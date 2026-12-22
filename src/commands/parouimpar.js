
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('parouimpar')
        .setDescription('[Diversao]Descubra se um número é par ou ímpar!')
        .addIntegerOption(option =>
            option
                .setName('numero')
                .setDescription('Digite um número')
                .setRequired(true)
        ),

    async execute(interaction) {
        const numero = interaction.options.getInteger('numero');

        if (numero % 2 === 0) {
            await interaction.reply(`O número ${numero} é PAR!`);
        } else {
            await interaction.reply(`O número ${numero} é ÍMPAR!`);
        }
    }
};
