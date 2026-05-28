const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('shuffle')
    .setDescription('Aleatoriza el orden de la cola'),
  async execute(interaction, client) {
    const queue = client.distube.getQueue(interaction.guildId);
    if (!queue) return interaction.reply('❌ No hay nada reproduciéndose.');

    try {
      await queue.shuffle();
      return interaction.reply('🔀 **Cola mezclada**');
    } catch (error) {
      return interaction.reply(`❌ Error: ${error.message.slice(0, 200)}`);
    }
  },
};
