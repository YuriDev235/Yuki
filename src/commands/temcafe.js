const { SlashCommandBuilder } = require ("discord.js");

    module.exports={
        data: new SlashCommandBuilder()
        .setName("temcafe")
        .setDescription("[Diversao]o bot respondera se tem cafe ou nao"),

        async execute(interaction) {
        await interaction.reply("tem nao man ");
        }
    };