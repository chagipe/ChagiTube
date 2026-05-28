
<p align="center">
  <img src="https://img.shields.io/badge/ChagiTube-Discord%20Music%20Bot-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="ChagiTube">
</p>

<p align="center">
  <b>🎵 Bot de música para Discord con reproducción desde YouTube y Spotify</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-18.x-339933?style=flat-square&logo=node.js&logoColor=white">
  <img src="https://img.shields.io/badge/discord.js-v14-5865F2?style=flat-square&logo=discord&logoColor=white">
  <img src="https://img.shields.io/badge/DisTube-v5-FF6B6B?style=flat-square">
  <img src="https://img.shields.io/badge/YouTube-FF0000?style=flat-square&logo=youtube&logoColor=white">
  <img src="https://img.shields.io/badge/Spotify-1DB954?style=flat-square&logo=spotify&logoColor=white">
</p>

---

## ✨ Características

- **🎧 Reproducción de música** desde YouTube y Spotify (canciones, playlists, álbumes)
- **📋 Cola de reproducción** con gestión completa
- **🔁 Modos de repetición** (canción, cola, desactivado)
- **🔀 Shuffle** para aleatorizar tu cola
- **⏯️ Control total**: play, pause, resume, skip, stop
- **🔊 Control de volumen** ajustable (1-100%)
- **📱 Slash commands** — interfaz moderna de Discord
- **⚡ Rápido y ligero** gracias a yt-dlp y @distube/spotify

## 🚀 Comandos

| Comando | Descripción |
|---------|-------------|
| `/play <consulta>` | Reproduce una canción o playlist (YouTube / Spotify) |
| `/pause` | Pausa la reproducción actual |
| `/resume` | Reanuda la reproducción |
| `/skip` | Salta a la siguiente canción |
| `/stop` | Detiene la reproducción y limpia la cola |
| `/queue` | Muestra la cola de reproducción |
| `/nowplaying` | Muestra la canción actual |
| `/loop <modo>` | Cambia el modo de repetición (0=off, 1=canción, 2=cola) |
| `/shuffle` | Aleatoriza la cola |
| `/volume <nivel>` | Ajusta el volumen (1-100) |

## 🛠️ Instalación

### Requisitos

- **Node.js 18+**
- **FFmpeg** (incluido automáticamente vía `ffmpeg-static`)
- Un Bot de Discord con puerta de enlace activada

### Pasos

1. **Clona el repositorio**

```bash
git clone https://github.com/chagipe/ChagiTube.git
cd ChagiTube
```

2. **Instala las dependencias**

```bash
npm install
```

3. **Configura las variables de entorno**

Copia el archivo `.env.example` a `.env` y completa tus datos:

```env
DISCORD_TOKEN=tu_token_aqui
CLIENT_ID=tu_client_id_aqui
```

4. **Despliega los comandos slash**

```bash
npm run deploy
```

5. **Inicia el bot**

```bash
npm start
```

## 📁 Estructura del proyecto

```
ChagiTube/
├── commands/          # Comandos slash del bot
│   ├── play.js
│   ├── pause.js
│   ├── resume.js
│   ├── skip.js
│   ├── stop.js
│   ├── queue.js
│   ├── nowplaying.js
│   ├── loop.js
│   ├── shuffle.js
│   └── volume.js
├── events/            # Eventos de Discord
│   ├── ready.js
│   └── interactionCreate.js
├── src/
│   ├── index.js       # Punto de entrada del bot
│   └── config.js      # Configuración (token, clientId)
├── deploy-commands.js # Script para registrar comandos
├── package.json
└── .env.example
```

## ⚙️ Tecnologías

- **[discord.js](https://discord.js.org/) v14** — Librería oficial de Discord
- **[DisTube](https://distube.js.org/) v5** — Framework de reproducción de música
- **[@distube/yt-dlp](https://github.com/distubejs/yt-dlp)** — Extracción de audio desde YouTube
- **[@distube/spotify](https://github.com/distubejs/spotify)** — Soporte para Spotify (canciones, playlists, álbumes)
- **[ffmpeg-static](https://github.com/eugeneware/ffmpeg-static)** — FFmpeg empaquetado

## 📄 Licencia

Este proyecto está bajo la licencia **MIT**.

---

<p align="center">
  Hecho con ❤️ por <a href="https://github.com/chagipe">chagipe</a>
</p>
