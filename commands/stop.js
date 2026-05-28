const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('stop')
    .setDescription('Detiene la reproducción y limpia la cola'),
  async execute(interaction, client) {
    const queue = client.distube.getQueue(interaction.guildId);
    if (!queue) return interaction.reply('❌ No hay nada reproduciéndose.');

    try {
      await queue.stop();
      return interaction.reply('⏹️ **Detenido** y cola limpiada.');
    } catch (error) {
      return interaction.reply(`❌ Error: ${error.message.slice(0, 200)}`);
    }
  },
};
