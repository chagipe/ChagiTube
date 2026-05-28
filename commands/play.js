const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('play')
    .setDescription('Reproduce una canción o playlist de YouTube / Spotify')
    .addStringOption(option =>
      option.setName('query')
        .setDescription('Nombre, URL de YouTube o URL de Spotify')
        .setRequired(true)
    ),
  async execute(interaction, client) {
    try {
      await interaction.deferReply();
    } catch {
      return;
    }

    let query = interaction.options.getString('query');
    // Strip playlist/list param from YouTube URLs to avoid yt-dlp paginating through entire playlists
    try {
      const url = new URL(query);
      if (url.hostname.includes('youtube.com') || url.hostname.includes('youtu.be')) {
        url.searchParams.delete('list');
        query = url.toString();
      }
    } catch {}
    const member = interaction.member;
    const voiceChannel = member.voice.channel;

    if (!voiceChannel) {
      return interaction.followUp('❌ Debes estar en un canal de voz.');
    }

    const permissions = voiceChannel.permissionsFor(interaction.guild.members.me);
    if (!permissions?.has('Connect') || !permissions?.has('Speak')) {
      return interaction.followUp('❌ No tengo permisos para conectar o hablar en ese canal.');
    }

    try {
      console.log('1. Calling distube.play...');
      const playPromise = client.distube.play(voiceChannel, query, {
        member: member,
        textChannel: interaction.channel,
      });
      const timeout = setTimeout(() => {
        console.error('TIMEOUT: distube.play took too long');
        interaction.followUp('⏱️ El proceso tomó demasiado tiempo. Revisa la consola para más detalles.').catch(() => {});
      }, 30000);
      await playPromise;
      clearTimeout(timeout);
      console.log('2. distube.play completed');
      return interaction.followUp('🔍 Buscando...');
    } catch (error) {
      console.error('Play error:', error);
      return interaction.followUp(`❌ Error: ${error.message.slice(0, 200)}`);
    }
  },
};
