client.on(Events.InteractionCreate, async interaction => {
    try {
        // Se for um clique no botão da moeda
        if (interaction.isButton()) {
            if (interaction.customId === "jogar-moeda") {
                const resultado = Math.random() < 0.5
                    ? "Cara"
                    : "Coroa";

                await interaction.reply({
                    content: `🪙 Deu **${resultado}**!`,
                    ephemeral: true
                });
            }

            return;
        }

        // Se for um comando slash
        if (!interaction.isChatInputCommand()) return;

        const comando = client.commands.get(interaction.commandName);

        if (comando) {
            await comando.execute(interaction);
        }
    } catch (erro) {
        console.error("Erro ao processar interação:", erro);

        if (!interaction.replied && !interaction.deferred) {
            await interaction.reply({
                content: "Olha que beleza essa carniça nao funcionou",
                ephemeral: true
            });
        }
    }
})