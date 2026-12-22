const { db, criarUsuario } = require('../database/database');
const {SlashCommandBuilder,ButtonStyle,ButtonBuilder, EmbedBuilder} = require("discord.js");

module.exports={
    data:new SlashCommandBuilder()
        .setName("saldo")
        .setDescription("[Economia] veja quantos memecoins voce tem!"),
    async execute(interaction){
        
            criarUsuario(interaction.user.id);
            
             const usuario = db.prepare(
            'SELECT saldo FROM usuarios WHERE id = ?'
        ).get(interaction.user.id);

            const saldo = usuario.saldo;

            const embed = new EmbedBuilder()
                .setTitle("Saldo")
                .setDescription(`Você está com **${saldo} memecoins!**`)
                .setColor(0x03fc17)
        
        await interaction.reply({
            embeds: [embed],
        });
    }
}

