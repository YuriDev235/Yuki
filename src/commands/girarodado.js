const {
    SlashCommandBuilder,
    EmbedBuilder,
    AttachmentBuilder,
    ButtonBuilder,
    ButtonStyle,
    ActionRowBuilder
} = require("discord.js");

const path = require("node:path");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("girarodado")
        .setDescription("[Diversao]Gire o dado e veja qual número vai cair"),

    async execute(interaction) {
        const imagem = new AttachmentBuilder(
            path.join(__dirname, "../../assets/images/dado6lados.jpg")
        );

        const embed = new EmbedBuilder()
            .setTitle("🎲 Girar o Dado")
            .setDescription(
                "Gire o dado de 6 lados e tente a sorte de tirar o número 6!"
            )
            .setImage("attachment://dado6lados.jpg")
            .setColor(0x372554);

        const botao = new ButtonBuilder()
            .setCustomId("girarodado")
            .setLabel("Girar o Dado")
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