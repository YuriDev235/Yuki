
const {
    SlashCommandBuilder,
    EmbedBuilder,
    ButtonBuilder,
    ButtonStyle,
    ActionRowBuilder
} = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("ppt")
        .setDescription("[Diversao]Jogue Pedra Papel ou Tesoura Contra o Bot"),

    async execute(interaction) {

        const embed = new EmbedBuilder()
            .setTitle("Pedra Papel Ou Tesoura")
            .setDescription("Jogue contra o bot Yuki!")
            .setColor(0xffffff);

        const Pedra = new ButtonBuilder()
            .setCustomId("pedrabotao")
            .setLabel("Pedra")
            .setEmoji("🪨")
            .setStyle(ButtonStyle.Primary);

        const Papel = new ButtonBuilder()
            .setCustomId("papelbotao")
            .setLabel("Papel")
            .setEmoji("📄")
            .setStyle(ButtonStyle.Primary);

        const Tesoura = new ButtonBuilder()
            .setCustomId("tesourabotao")
            .setLabel("Tesoura")
            .setEmoji("✂️")
            .setStyle(ButtonStyle.Primary);

        const linha = new ActionRowBuilder()
            .addComponents(Pedra, Papel, Tesoura);

        await interaction.reply({
            embeds: [embed],
            components: [linha]
        });

        const mensagem = await interaction.fetchReply();

    const resposta = await mensagem.awaitMessageComponent({
    time: 30000,
    filter: (i) => i.user.id === interaction.user.id
    });

        const escolhas = {
            pedrabotao: 'pedra',
            papelbotao: 'papel',
            tesourabotao: 'tesoura'
        };

        const escolhaUsuario = escolhas[resposta.customId];

        const opcoes = ['pedra', 'papel', 'tesoura'];

        const escolhaBot = opcoes[
            Math.floor(Math.random() * opcoes.length)
        ];

        let resultado;

        if (escolhaUsuario === escolhaBot) {
            resultado = 'Empate!';
        } else if (
            (escolhaUsuario === 'pedra' && escolhaBot === 'tesoura') ||
            (escolhaUsuario === 'papel' && escolhaBot === 'pedra') ||
            (escolhaUsuario === 'tesoura' && escolhaBot === 'papel')
        ) {
            resultado = 'Você venceu!';
        } else {
            resultado = 'Você perdeu!';
        }

        await resposta.update({
            content: `Você escolheu **${escolhaUsuario}**!\nYuki escolheu **${escolhaBot}**!\n\n**${resultado}**`,
            embeds: [],
            components: []
        });
    }
};
