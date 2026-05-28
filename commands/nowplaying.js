const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('nowplaying')
    .setDescription('Muestra la canción que se está reproduciendo'),
  async execute(interaction, client) {
    const queue = client.distube.getQueue(interaction.guildId);
    if (!queue) return interaction.reply('❌ No hay nada reproduciéndose.');

    const song = queue.songs[0];
    const progress = queue.formattedCurrentTime;
    const total = song.formattedDuration;

    const embed = new EmbedBuilder()
      .setColor(0x5865F2)
      .setTitle('🎵 Reproduciendo ahora')
      .setDescription(`[${song.name}](${song.url})`)
      .addFields(
        { name: 'Duración', value: `${progress} / ${total}`, inline: true },
        { name: 'Solicitado por', value: `${song.user}`, inline: true },
        { name: 'Canal', value: `${queue.voiceChannel.name}`, inline: true }
      )
      .setTimestamp();

    return interaction.reply({ embeds: [embed] });
  },
};
