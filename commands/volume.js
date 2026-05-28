const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('volume')
    .setDescription('Cambia el volumen')
    .addIntegerOption(option =>
      option.setName('nivel')
        .setDescription('Volumen (1-100)')
        .setRequired(true)
        .setMinValue(1)
        .setMaxValue(100)
    ),
  async execute(interaction, client) {
    const queue = client.distube.getQueue(interaction.guildId);
    if (!queue) return interaction.reply('❌ No hay nada reproduciéndose.');

    const volume = interaction.options.getInteger('nivel');

    try {
      await queue.setVolume(volume);
      return interaction.reply(`🔊 Volumen ajustado a **${volume}%**`);
    } catch (error) {
      return interaction.reply(`❌ Error: ${error.message.slice(0, 200)}`);
    }
  },
};
