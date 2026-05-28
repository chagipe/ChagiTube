const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('queue')
    .setDescription('Muestra la cola de reproducción'),
  async execute(interaction, client) {
    const queue = client.distube.getQueue(interaction.guildId);
    if (!queue) return interaction.reply('❌ No hay nada reproduciéndose.');

    const songs = queue.songs;
    const embed = new EmbedBuilder()
      .setColor(0x5865F2)
      .setTitle('🎶 Cola de reproducción')
      .setDescription(
        songs.slice(0, 15).map((song, i) =>
          i === 0
            ? `**▶️ Reproduciendo:** [${song.name}](${song.url}) — \`${song.formattedDuration}\``
            : `**${i}.** [${song.name}](${song.url}) — \`${song.formattedDuration}\``
        ).join('\n')
      )
      .setFooter({ text: `${songs.length} canciones en cola` });

    if (songs.length > 15) {
      embed.addFields({
        name: 'Y más...',
        value: `Y **${songs.length - 15}** canciones más.`,
      });
    }

    return interaction.reply({ embeds: [embed] });
  },
};
