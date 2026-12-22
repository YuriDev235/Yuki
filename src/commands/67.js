const { SlashCommandBuilder } = require ("discord.js");

    module.exports={
        data: new SlashCommandBuilder()
        .setName("67")
        .setDescription("[Diversao]six seven :3"),

        async execute(interaction){
            await interaction.reply("man nao sem 67 por favor");      
        }
    }