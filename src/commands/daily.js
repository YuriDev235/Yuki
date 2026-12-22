const {SlashCommandBuilder,ButtonBuilder,ButtonStyle, EmbedBuilder, ActionRowBuilder, AttachmentBuilder, Attachment} = require("discord.js")
const { criarUsuario } = require('../database/database');

const path = require("node:path");

function verificarUltimoDaily(ultimoDaily) {
    const agora = Date.now();

    const cooldown = 24 * 60 * 60 * 1000;

    return agora - ultimoDaily >= cooldown;
}

module.exports = {
    data:new SlashCommandBuilder()
        .setName("daily")
        .setDescription("a cada 23:59:59 horas,abra um bau para ve se ganhe premios"),

    async execute(interaction){
        criarUsuario(interaction.user.id);
        const embed = new EmbedBuilder()
            .setTitle("Daily!")
            .setColor(0x279c00)
            .setImage("attachment://bau_desenhado.avif")
            .setDescription("opa um bau! clique no botao para resgata-lo!");
        const imagem = new AttachmentBuilder(
            path.join(__dirname, "../../assets/images/bau_desenhado.avif")
        );
        const botao = new ButtonBuilder()
            .setCustomId("botao")
            .setLabel("Abrir Bau")
            .setStyle(ButtonStyle.Primary);
        const linha = new ActionRowBuilder()
            .addComponents(botao);
        await interaction.reply({
            embeds: [embed],
            files:  [imagem],
            components: [linha]
        });
    }
};