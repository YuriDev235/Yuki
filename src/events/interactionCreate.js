
const { Events } = require("discord.js");
module.exports = (client) => {
    client.on(Events.InteractionCreate, async interaction => {
        //configurar.js
        
        // caraocoroaevents.js
        try {
            // Se for um clique em um botão
            if (interaction.isButton()) {
                // Botão da moeda
                if (interaction.customId === "jogar-moeda") {
                    const resultado = Math.random() < 0.5
                        ? "Cara"
                        : "Coroa";

                    await interaction.reply({
                        content: `🪙 Deu **${resultado}**!`,
                        ephemeral: true
                    });
                }  
                //girar o dado 
                 if (interaction.isButton()){
                if(interaction.customId === "girarodado"){
                   const resultado = Math.floor(Math.random() * 6) + 1 
                    await interaction.reply({
                        content: `Deu ${resultado}`,
                         ephemeral: true
                    });

                //pedrapapeltesoura.js

                    if(interaction.isButton()){
                        if(interaction.customId === "pedrabotao","papelbotao","tesourabotao"){
                            const opçoes = ["Pedra","Papel","Tesoura"]
                            const escolhaBot = opçoes[Math.Flor(Math.random() * opçoes.length)]
                            if(inter)
                            await interaction.reply({
                                content: `Escolhi ${escolhaBot} e voce escolheu ${escolhacliente} entao eu {resultado}`
                            })
                        }
                    }
                    
                    return;
                }
            }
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
<<<<<<< Updated upstream
                    content: "Olha Essa Carniça NAO QUE FUNCIONAR",
=======

                    content: "Olha so essa carniça NAO QUER FUNCIONAR.",
                    

>>>>>>> Stashed changes
                    ephemeral: true
                });
            }
         
         }
        
        
    });
};
