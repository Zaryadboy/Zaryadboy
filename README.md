# ⚡ Zaryadboy

**An Uzbek-speaking desktop voice assistant for Windows.** A small robot lives on your screen, listens for its name, understands spoken Uzbek and gets things done: opens apps, plays music, writes documents, helps you study, and answers from Telegram when you are away.

**O'zbekcha ovozli yordamchi robot.** Windows noutbukda yashaydi, ismini aytsangiz uyg'onadi va aytganingizni bajaradi.

> Status: early personal project, built with heavy use of AI coding tools. Windows only. Interface and voice are in Uzbek.

## Why

Mainstream voice assistants do not offer a proper Uzbek experience. Zaryadboy is an attempt to make a hands-free assistant that works in Uzbek first, on an ordinary laptop, using free API tiers.

## What it can do

- **Voice:** wake word, live conversation, Uzbek text-to-speech that runs locally on the laptop
- **Computer:** opens and focuses apps, controls the browser, volume and media, finds and organises files
- **Screen:** maps every open window, the taskbar and on-screen text, highlights where a button is, clicks it by name or number
- **Multi-step commands:** "open Google, type YouTube, then find the most popular HTML course and play it"
- **Documents:** creates, reads and edits Word, Excel, PowerPoint and PDF files
- **Study:** Japanese vocabulary drills, daily kanji, lecture recording and summaries, focus timer
- **Telegram:** remote control from your phone, reminders, voice calls with the assistant
- **Optional cloud:** a Cloudflare Worker keeps the Telegram side working while the laptop is off
- **Self-check:** tests API keys and connections daily and warns before something expires

## Install

1. Install [Node.js LTS](https://nodejs.org).
2. Download this repository and run `Ornatish.bat`. Speech models are downloaded automatically.
3. Get a free Gemini key at [aistudio.google.com](https://aistudio.google.com/apikey) and paste it when the robot asks.
4. Everything else (Telegram, Spotify, Google, cloud) is optional and is connected from the tray menu.

Settings live in `.env` (see `.env.example`). Never share that file.

## Safety

- API keys and personal data stay in local files that are excluded from Git.
- It asks for confirmation before posting to a channel, sending messages or doing anything that cannot be undone.
- It never types passwords or makes payments.
- Text from websites, files and the screen is treated as data, not as commands.
- Voice, and any screen or file you ask about, is sent to the Google Gemini API.

## Project layout

See [LOYIHA.md](LOYIHA.md) (Uzbek) for what each file does. User guide: [OQING.txt](OQING.txt).

| Folder | What is inside |
|---|---|
| `src/` | Electron main process, tools, integrations |
| `ui/` | Robot, live conversation, windows |
| `ovoz-kod/` | Local Uzbek speech synthesis |
| `qongiroq-kod/` | Telegram voice calls |
| `bulut-manba/`, `bulut/` | Cloudflare Worker source and build |

## Third-party components

- Uzbek voice: [Gapiring](https://gapi.uz) by Gapi. Code MIT, model CC BY 4.0. See `ovoz-kod/LICENSE-gapiring-model`.
- MP3 encoder: lamejs, see `ovoz-kod/LICENSE-lamejs`.
- PDF reading: pdf.js, see `src/vendor/pdf/LICENSE`.
- Telegram calls use Telethon and py-tgcalls under their own licenses.

## License

[MIT](LICENSE). The third-party components listed above keep their own licenses.
