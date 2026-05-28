const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('pause')
    .setDescription('Pausa la reproducción actual'),
  async execute(interaction, client) {
    const queue = client.distube.getQueue(interaction.guildId);
    if (!queue) return interaction.reply('❌ No hay nada reproduciéndose.');

    if (queue.paused) return interaction.reply('⚠️ Ya está pausado.');

    try {
      await queue.pause();
      return interaction.reply('⏸️ **Pausado**');
    } catch (error) {
      return interaction.reply(`❌ Error: ${error.message.slice(0, 200)}`);
    }
  },
};
