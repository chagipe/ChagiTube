const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('resume')
    .setDescription('Reanuda la reproducción'),
  async execute(interaction, client) {
    const queue = client.distube.getQueue(interaction.guildId);
    if (!queue) return interaction.reply('❌ No hay nada reproduciéndose.');

    if (!queue.paused) return interaction.reply('⚠️ Ya está reproduciéndose.');

    try {
      await queue.resume();
      return interaction.reply('▶️ **Reanudado**');
    } catch (error) {
      return interaction.reply(`❌ Error: ${error.message.slice(0, 200)}`);
    }
  },
};
