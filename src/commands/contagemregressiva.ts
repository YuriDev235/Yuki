import { SlashCommandBuilder, EmbedBuilder, ChatInputCommandInteraction } from "discord.js";

export const data = new SlashCommandBuilder()
  .setName("contagemregressiva")
  .setDescription("[Tempo Ilimitado!] Comando para saber quanto tempo falta para o Natal e o Ano Novo!");

export async function execute(interaction: ChatInputCommandInteraction) {
  const natal = "<t:1798167600:R>";
  const anonovo = "<t:1798686000:R>";

  const embed = new EmbedBuilder()
    .setTitle("Contagem Regressiva")
    .setDescription(`Faltam cerca de ${natal} para o Natal e ${anonovo} para o Ano Novo!`)
    .setColor("Random");

  await interaction.reply({
    embeds: [embed],
  });
}

   