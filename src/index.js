const db = require('./database/database');

const fs = require("node:fs");

const path = require("node:path");
const {
    Client,
    Collection,
    Events,
    GatewayIntentBits
} = require("discord.js");

require("dotenv").config({ path: "./config/.env" });

const client = new Client({
    intents: [GatewayIntentBits.Guilds],
});

client.commands = new Collection();

// Carrega os comandos
const pastaComandos = path.join(__dirname, "commands");

for (const arquivo of fs.readdirSync(pastaComandos).filter(nome => nome.endsWith(".js"))) {
    const comando = require(path.join(pastaComandos, arquivo));
    client.commands.set(comando.data.name, comando);
}

// Bot online
client.once(Events.ClientReady, bot => {
    console.log(`Bot online: ${bot.user.tag}`);
});

// Carrega o evento de interações
const eventoInteraction = require(
    path.join(__dirname, "events", "interactionCreate.js")
);

eventoInteraction(client);

client.login(process.env.DISCORD_TOKEN);
