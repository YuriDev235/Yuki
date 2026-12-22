
const {
    SlashCommandBuilder,
    EmbedBuilder,
    AttachmentBuilder,
    ButtonBuilder,
    ButtonStyle,
    ActionRowBuilder
} = require('discord.js');

const path = require('node:path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('caraoucoroa')
        .setDescription('[Diversao]Jogue cara ou coroa com seus amigos!'),

    async execute(interaction) {
        const imagem = new AttachmentBuilder(
            path.join(__dirname, '../../assets/images/moeda1real.jpg')
        );

        const embed = new EmbedBuilder()
            .setTitle('Cara ou Coroa')
            .setDescription('Clique no botão abaixo para jogar!')
            .setColor(0x372554)
            .setImage('attachment://moeda1real.jpg');

        const botao = new ButtonBuilder()
            .setCustomId('jogar-moeda')
            .setLabel('Jogar Moeda')
            .setEmoji('🪙')
            .setStyle(ButtonStyle.Primary);

        const linha = new ActionRowBuilder()
            .addComponents(botao);

        await interaction.reply({
            embeds: [embed],
            files: [imagem],
            components: [linha]
        });
    }
};
