# Telegram qo'ng'irog'i: zapas akkaunt orqali FAQAT egasi bilan gaplashadi. Zaryadboy bilan stdin/stdout orqali JSON qatorlarda so'zlashadi
# Buyruqlar: kir, kod, parol, qil, ol, o (ovoz), tozala, tugat, qoy, chiq    Xabarlar: h=...
import asyncio, atexit, base64, gc, json, sys, threading, time

RATE = 48000
FRAME = RATE // 100 * 2          # 10 ms, 48 kHz mono s16le

def ayt(**o):
    sys.stdout.buffer.write((json.dumps(o) + "\n").encode()); sys.stdout.buffer.flush()

try:
    from telethon import TelegramClient, errors, events
    from telethon.sessions import StringSession
    from pytgcalls import PyTgCalls, filters
    from pytgcalls.exceptions import CallBusy, CallDeclined, CallDiscarded, NotInCallError, TimedOutAnswer
    from pytgcalls.types import CallConfig, ChatUpdate, Device, Direction, ExternalMedia, MediaStream, RecordStream
    from pytgcalls.types.raw import AudioParameters
except Exception as e:
    ayt(h="yuklanmadi", x=repr(e)[:300]); sys.exit(3)

SABAB = {TimedOutAnswer: "javob bermadi", CallDeclined: "rad etildi", CallBusy: "band", CallDiscarded: "go'shak qo'yildi"}

class Aloqa:
    def __init__(s):
        s.c = s.t = None; s.egasi = 0; s.tel = s.hash = None
        s.hol = "bosh"           # bosh | jiringlayapti | ulanyapti | gaplashuv
        s.chiq = bytearray(); s.kir = bytearray(); s.tugash = False; s.ish = None; s.oqim = None; s.taniydi = False; s.bekor = False

    async def kir_(s, m):
        if s.c: await s.c.disconnect()
        s.egasi = int(m["egasi"]); s.tel = m.get("tel")
        s.c = TelegramClient(StringSession(m.get("sess") or ""), int(m["api_id"]), m["api_hash"],
                             device_model="Zaryadboy", app_version="1.0", system_version="Windows", lang_code="uz")
        await s.c.connect()
        if await s.c.is_user_authorized(): return await s.tayyor()
        if m.get("sess"): return ayt(h="chiqarilgan")
        s.hash = (await s.c.send_code_request(s.tel)).phone_code_hash
        ayt(h="kod_kerak")

    async def kod(s, m):
        try: await s.c.sign_in(s.tel, m["kod"], phone_code_hash=s.hash)
        except errors.SessionPasswordNeededError: return ayt(h="parol_kerak")
        await s.tayyor()

    async def parol(s, m):
        await s.c.sign_in(password=m["p"]); await s.tayyor()

    async def tayyor(s):
        men = await s.c.get_me()
        if men.id == s.egasi:
            await s.c.log_out(); return ayt(h="asosiy")
        s.t = PyTgCalls(s.c)
        atexit.register(s.bosat)
        S = ChatUpdate.Status
        s.t.on_update(filters.stream_frame(Direction.INCOMING, Device.MICROPHONE | Device.SPEAKER))(s.eshit)
        s.t.on_update(filters.chat_update(S.LEFT_CALL | S.DISCARDED_CALL))(s.ketdi)
        s.t.on_update(filters.chat_update(S.INCOMING_CALL))(s.keldi)
        await s.t.start()
        s.c.add_event_handler(s.xabar, events.NewMessage(incoming=True, from_users=None, func=lambda e: e.is_private and e.sender_id == s.egasi))
        ayt(h="kirdi", sess=s.c.session.save(), id=men.id, nom=men.first_name or "", user=men.username or "")
        await s.tani()

    def bosat(s):                # ntgcalls Python yopilishidan oldin bo'shatilmasa, jarayon qulab tushadi
        try: s.t._binding = None; gc.collect()
        except Exception: pass

    async def tani(s):           # qo'ng'iroq uchun akkaunt egasini "tanishi" kerak: u bir marta yozgan bo'lsa yetadi
        for i in range(2):
            try:
                await s.c.get_input_entity(s.egasi)
                if not s.taniydi: s.taniydi = True
                return ayt(h="tanidi")
            except ValueError:
                if i == 0: await s.c.get_dialogs(limit=100)
        ayt(h="salom_kerak")

    async def xabar(s, e):
        if not s.taniydi:
            try: await e.get_input_sender()
            except Exception: pass
            await s.tani()

    async def eshit(s, _, u):
        if s.hol != "gaplashuv" or u.chat_id != s.egasi: return
        for f in u.frames: s.kir += f.frame
        if len(s.kir) >= FRAME * 4:
            b = bytes(s.kir); s.kir.clear(); ayt(h="i", p=base64.b64encode(b).decode())

    async def keldi(s, _, u):
        if u.chat_id != s.egasi: return          # begonaga javob yo'q
        if s.hol == "bosh": s.hol = "jiringlayapti"; ayt(h="jiringladi")

    async def ketdi(s, _, u):
        if u.chat_id == s.egasi and s.hol in ("gaplashuv", "jiringlayapti"): await s.tugadi("go'shak qo'yildi")

    async def ulan(s, chaqir):
        if s.hol != ("bosh" if chaqir else "jiringlayapti"): return ayt(h="band")
        if chaqir and not s.taniydi:
            await s.tani()
            if not s.taniydi: return ayt(h="tugadi", s="tanimayman", oldin=True)
        s.hol = "ulanyapti"; s.bekor = False
        try:
            a = AudioParameters(RATE, 1)
            await s.t.play(s.egasi, MediaStream(ExternalMedia.AUDIO, a, video_flags=MediaStream.Flags.IGNORE), CallConfig(timeout=45))
            await s.t.record(s.egasi, RecordStream(True, a))
            if s.bekor: raise asyncio.CancelledError
        except (Exception, asyncio.CancelledError) as e:
            x = SABAB.get(type(e)) or ("bekor qilindi" if isinstance(e, asyncio.CancelledError) else "xato: " + repr(e)[:200])
            await s.uz(); s.hol = "bosh"; return ayt(h="tugadi", s=x, oldin=True)
        s.chiq.clear(); s.kir.clear(); s.tugash = False; s.hol = "gaplashuv"
        ayt(h="ulandi"); s.oqim = asyncio.create_task(s.yubor())

    async def yubor(s):          # aniq soat bo'yicha 10 ms dan: ovoz yoki jimlik
        keyin = oxir = time.monotonic(); boshi = keyin
        while s.hol == "gaplashuv":
            b = bytes(s.chiq[:FRAME]).ljust(FRAME, b"\0"); del s.chiq[:FRAME]
            try: await s.t.send_frame(s.egasi, Device.MICROPHONE, b); oxir = time.monotonic()
            except Exception:
                if time.monotonic() - oxir > 5: return await s.tugadi("aloqa uzildi")
            h = time.monotonic()
            if s.tugash and not s.chiq:
                await asyncio.sleep(.6); return await s.tugadi("suhbat tugadi")
            if h - boshi > 1200: return await s.tugadi("20 daqiqa to'ldi")
            keyin += .01
            if h - keyin > .08: keyin = h
            await asyncio.sleep(max(0.0, keyin - h))

    async def uz(s):
        for _ in range(2):
            try: await asyncio.wait_for(s.t.leave_call(s.egasi), 5)
            except NotInCallError: return
            except Exception: pass

    async def tugadi(s, x):
        if s.hol in ("bosh", "yopilyapti"): return
        s.hol = "yopilyapti"; s.chiq.clear()
        if s.oqim and s.oqim is not asyncio.current_task(): s.oqim.cancel()
        await s.uz(); s.hol = "bosh"; ayt(h="tugadi", s=x)

    async def bajar(s, m):
        a = m.get("a")
        try:
            if a == "kir": await s.kir_(m)
            elif a == "kod": await s.kod(m)
            elif a == "parol": await s.parol(m)
            elif a in ("qil", "ol"): s.ish = asyncio.current_task(); await s.ulan(a == "qil")
            elif a == "qoy":
                if s.hol == "ulanyapti": s.bekor = True; s.ish and s.ish.cancel()
                else: await s.tugadi("go'shak qo'yildi")
            elif a == "chiq":
                await s.tugadi("uzildi")
                if s.c: await s.c.log_out()
                ayt(h="chiqdi")
        except Exception as e:
            ayt(h="xato", a=a, x=type(e).__name__, s=getattr(e, "seconds", 0) or 0, m=str(e)[:200])

async def asosiy():
    loop = asyncio.get_running_loop(); q = asyncio.Queue(); al = Aloqa(); ishlar = set()
    def oqi():
        for l in sys.stdin.buffer: loop.call_soon_threadsafe(q.put_nowait, l)
        loop.call_soon_threadsafe(q.put_nowait, None)
    threading.Thread(target=oqi, daemon=True).start()
    ayt(h="yuklandi")
    while (l := await q.get()) is not None:
        try: m = json.loads(l)
        except ValueError: continue
        a = m.get("a")
        if a == "o":
            if al.hol == "gaplashuv": al.chiq += base64.b64decode(m["p"])
        elif a == "tozala": al.chiq.clear()
        elif a == "tugat": al.tugash = True
        else:
            t = asyncio.create_task(al.bajar(m)); ishlar.add(t); t.add_done_callback(ishlar.discard)
    await al.tugadi("dastur yopildi")
    if al.c: await al.c.disconnect()

asyncio.run(asosiy())
