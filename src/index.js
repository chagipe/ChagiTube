const { Client, GatewayIntentBits, Collection } = require('discord.js');
const { DisTube } = require('distube');
const { YtDlpPlugin } = require('@distube/yt-dlp');
const { SpotifyPlugin } = require('@distube/spotify');
const config = require('./config');
const fs = require('fs');
const path = require('path');

process.env.FFMPEG_PATH = require('ffmpeg-static');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildVoiceStates,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.commands = new Collection();

const commandsPath = path.join(__dirname, '..', 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
  const command = require(path.join(commandsPath, file));
  if ('data' in command && 'execute' in command) {
    client.commands.set(command.data.name, command);
  }
}

const eventsPath = path.join(__dirname, '..', 'events');
const eventFiles = fs.readdirSync(eventsPath).filter(file => file.endsWith('.js'));

for (const file of eventFiles) {
  const event = require(path.join(eventsPath, file));
  if (event.once) {
    client.once(event.name, (...args) => event.execute(...args));
  } else {
    client.on(event.name, (...args) => event.execute(...args, client));
  }
}

client.distube = new DisTube(client, {
  emitNewSongOnly: true,
  nsfw: false,
  savePreviousSongs: true,
  ffmpeg: {
    path: require('ffmpeg-static'),
  },
  plugins: [new SpotifyPlugin(), new YtDlpPlugin({ update: true })],
});

client.distube
  .on('debug', (msg) => console.log(`[Distube Debug] ${msg}`))
  .on('playSong', (queue, song) => {
    queue.textChannel?.send(
      `🎵 **Reproduciendo:** ${song.name} — \`${song.formattedDuration}\`\nSolicitado por: ${song.user}`
    );
  })
  .on('addSong', (queue, song) => {
    queue.textChannel?.send(
      `✅ **Añadido a la cola:** ${song.name} — \`${song.formattedDuration}\``
    );
  })
  .on('addList', (queue, playlist) => {
    queue.textChannel?.send(
      `📋 **Playlist añadida:** ${playlist.name} — \`${playlist.songs.length} canciones\``
    );
  })
  .on('finish', (queue) => {
    queue.textChannel?.send('🏁 La cola ha terminado.');
  })
  .on('empty', (queue) => {
    queue.textChannel?.send('👋 El canal está vacío, me voy...');
  })
  .on('disconnect', (queue) => {
    queue.textChannel?.send('❌ Desconectado del canal de voz.');
  })
  .on('error', (channel, error) => {
    console.error('=== DISTUBE ERROR ===', error);
    channel?.send(`⚠️ Error: ${error.message.slice(0, 200)}`);
  })
  .on('noRelated', (queue) => {
    queue.textChannel?.send('❌ No se encontraron canciones relacionadas.');
  })
  .on('initQueue', (queue) => {
    queue.volume = 80;
  });

client.login(config.token);
