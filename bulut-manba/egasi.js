// kanal nomi kod ichida emas, sozlamada turadi (ornat.js .env dan yuboradi)
import {env} from 'cloudflare:workers';
globalThis.ZB_KANAL=env.KANAL||'';
