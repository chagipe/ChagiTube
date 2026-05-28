module.exports = {
  name: 'clientReady',
  once: true,
  execute(client) {
    console.log(`✅ ${client.user.tag} está online y listo!`);
    client.user.setActivity('/play | ChagiTube', { type: 2 });
  },
};
