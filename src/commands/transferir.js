
const {
    SlashCommandBuilder,
    EmbedBuilder,
    ButtonBuilder,
    ButtonStyle,
    ActionRowBuilder
} = require("discord.js");

const { db, criarUsuario } = require("../database/database");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("transferir")
        .setDescription("[Diversao]Transfira memecoins para alguém do servidor!")

        .addUserOption(option =>
            option
                .setName("usuario")
                .setDescription("Quem vai receber as memecoins?")
                .setRequired(true)
        )

        .addIntegerOption(option =>
            option
                .setName("valor")
                .setDescription("Quantas moedas deseja transferir?")
                .setRequired(true)
                .setMinValue(1)
        ),

    async execute(interaction) {

        // 1. Pegar os dados
        const valor = interaction.options.getInteger("valor");
        const destinatario = interaction.options.getUser("usuario");
        const remetente = interaction.user;

        // 2. Validar destinatário
        if (destinatario.id === remetente.id) {
            return interaction.reply({
                content: "Você não pode transferir moedas para si mesmo!",
                ephemeral: true
            });
        }

        if (destinatario.bot) {
            return interaction.reply({
                content: "Você não pode transferir moedas para um bot!",
                ephemeral: true
            });
        }

        // 3. Garantir que os dois usuários existem
        criarUsuario(remetente.id);
        criarUsuario(destinatario.id);

        // 4. Verificar saldo inicial
        const conta = db.prepare(
            "SELECT saldo FROM usuarios WHERE id = ?"
        ).get(remetente.id);

        if (conta.saldo < valor) {
            return interaction.reply({
                content: "Você não possui memecoins suficientes!",
                ephemeral: true
            });
        }

        // 5. Criar Embed
        const embed = new EmbedBuilder()
            .setTitle("💸 Transferir")
            .setDescription(
                `Você quer realmente transferir **${valor} memecoins** para ${destinatario}? 👀`
            )
            .setColor(0x372554);

        // 6. Criar botões
        const confirmar = new ButtonBuilder()
            .setCustomId("confirmar_transferencia")
            .setLabel("Confirmar")
            .setStyle(ButtonStyle.Success);

        const cancelar = new ButtonBuilder()
            .setCustomId("cancelar_transferencia")
            .setLabel("Cancelar")
            .setStyle(ButtonStyle.Danger);

        const linha = new ActionRowBuilder()
            .addComponents(confirmar, cancelar);

        // 7. Enviar mensagem
        await interaction.reply({
            embeds: [embed],
            components: [linha]
        });

        // 8. Esperar o clique
        const mensagem = await interaction.fetchReply();

        try {
            const resposta = await mensagem.awaitMessageComponent({
                filter: i => i.user.id === remetente.id,
                time: 60000
            });

            // 9. Cancelar transferência
            if (resposta.customId === "cancelar_transferencia") {
                return resposta.update({
                    content: "❌ Transferência cancelada!",
                    embeds: [],
                    components: []
                });
            }

            // 10. Confirmar transferência
            if (resposta.customId === "confirmar_transferencia") {

                // Transação SQLite: as duas alterações acontecem juntas
                const transferir = db.transaction(() => {

                    const saldoAtual = db.prepare(
                        "SELECT saldo FROM usuarios WHERE id = ?"
                    ).get(remetente.id);

                    // Verificar novamente o saldo
                    if (!saldoAtual || saldoAtual.saldo < valor) {
                        return false;
                    }

                    // Retirar moedas do remetente
                    db.prepare(
                        "UPDATE usuarios SET saldo = saldo - ? WHERE id = ?"
                    ).run(valor, remetente.id);

                    // Adicionar moedas ao destinatário
                    db.prepare(
                        "UPDATE usuarios SET saldo = saldo + ? WHERE id = ?"
                    ).run(valor, destinatario.id);

                    return true;
                });

                const sucesso = transferir();

                if (!sucesso) {
                    return resposta.update({
                        content: "❌ Saldo insuficiente! A transferência não foi realizada.",
                        embeds: [],
                        components: []
                    });
                }

                // 11. Confirmar visualmente
                const embedFinal = new EmbedBuilder()
                    .setTitle("✅ Transferência realizada!")
                    .setDescription(
                        `**${remetente}** transferiu **${valor} memecoins** para **${destinatario}**!`
                    )
                    .setColor(0x279c00);

                await resposta.update({
                    embeds: [embedFinal],
                    components: []
                });
            }

        } catch (error) {

            // Tempo de confirmação expirado
            await interaction.editReply({
                content: "⌛ O tempo para confirmar a transferência expirou!",
                embeds: [],
                components: []
            });
        }
    }
};