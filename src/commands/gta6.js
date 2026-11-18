const {SlashCommandBuilder,EmbedBuilder,ButtonStyle,ActionRowButton, AttachmentBuilder} = require("discord.js");
const path = require("node:path");
module.exports={
    data:new SlashCommandBuilder()
        .setName("gta6")
        .setDescription("veja a contagem pro Grand Theft Auto VI"),

    async execute(interaction){
        const imagem = new AttachmentBuilder(
            path.join(__dirname,"../../assets/images/gta6.webp"),
        )

        const embed = new EmbedBuilder()
            .setTitle("Grand Theft Auto VI")
            .setImage("attachment://gta6.webp")
            .setDescription("Grand Theft Auto VI irá lançar em diferentes países listados:\n\n" +
                "🇳🇿 Nova Zelândia: <t:1794999600:R>\n" +
                "🇦🇺 Austrália (Sydney): <t:1795006800:R>\n" +
                "🇯🇵 Japão e Coreia do Sul: <t:1795014000:R>\n" +
                "🇧🇷 Brasil e Argentina: <t:1795057200:R>\n" +
                "🇺🇸 USA (Costa Leste): <t:1795060800:R>\n" +
                "🇺🇸 USA (Costa Oeste): <t:1795071600:R>\n" +
                "🇪🇺 Europa (Reino Unido / Portugal / Europa Central): <t:1795042800:T>"
                )

          await interaction.reply({
            embeds: [embed],
            files: [imagem],
           
        });
    }
}