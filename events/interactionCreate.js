module.exports = {
  name: 'interactionCreate',
  async execute(interaction, client) {
    if (!interaction.isChatInputCommand()) return;

    const command = client.commands.get(interaction.commandName);

    if (!command) {
      return interaction.reply({ content: '❌ Comando no encontrado.', flags: 64 });
    }

    try {
      await command.execute(interaction, client);
    } catch (error) {
      console.error(`Error ejecutando ${interaction.commandName}:`, error);
      const reply = { content: '❌ Hubo un error al ejecutar este comando.', flags: 64 };
      try {
        if (interaction.replied || interaction.deferred) {
          await interaction.followUp(reply);
        } else {
          await interaction.reply(reply);
        }
      } catch (e) {
        console.error('Error al responder interacción:', e.message);
      }
    }
  },
};
