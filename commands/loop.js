const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('loop')
    .setDescription('Cambia el modo de repetición')
    .addIntegerOption(option =>
      option.setName('modo')
        .setDescription('Modo de repetición')
        .setRequired(true)
        .addChoices(
          { name: 'Desactivado', value: 0 },
          { name: 'Canción', value: 1 },
          { name: 'Cola', value: 2 },
        )
    ),
  async execute(interaction, client) {
    const queue = client.distube.getQueue(interaction.guildId);
    if (!queue) return interaction.reply('❌ No hay nada reproduciéndose.');

    const mode = interaction.options.getInteger('modo');
    const modes = ['Desactivado', '🔂 Canción', '🔁 Cola'];

    try {
      await queue.setRepeatMode(mode);
      return interaction.reply(`🔄 Loop: **${modes[mode]}**`);
    } catch (error) {
      return interaction.reply(`❌ Error: ${error.message.slice(0, 200)}`);
    }
  },
};
