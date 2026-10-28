const {SlashCommandBuilder,EmbedBuilder,AttachmentBuilder,ButtonBuilder,ButtonStyle,ActionRowBuilder} = require("discord.js");

const path = require("node:path");

module.exports={
    data: new SlashCommandBuilder ()
        .setName("ppt")
        .setDescription("Jogue Pedra Papel ou Tesoura Contra o Bot"),

    async execute(interaction){
        const embed = new EmbedBuilder()
        .setTitle("Pedra Papel Ou Tesoura")
        .setDescription("Jogue Pedra Papel Ou Tesoura contra o bot Yuki")
        .setColor(0xffffff)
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
        .addComponents(Pedra,Papel,Tesoura);
    
    await interaction.reply({
        embeds: [embed],
        components: [linha]
    });
    }
};