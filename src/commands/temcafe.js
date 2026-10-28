const { SlashCommandBuilder } = require ("discord.js");

    module.exports={
        data: new SlashCommandBuilder()
        .setName("temcafe")
        .setDescription("o bot respondera se tem cafe ou nao"),

        async execute(interaction) {
        await interaction.reply("tem nao man ");
        }
    };