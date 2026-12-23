
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import {
    Client,
    Collection,
    Events,
    GatewayIntentBits
} from "discord.js";

const require = createRequire(import.meta.url);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

require("dotenv").config({ path: "./config/.env" });

const { db } = require("./database/database.js");
type YukiClient = Client & {
    commands: Collection<string, any>;
};
const client = new Client({
    intents: [GatewayIntentBits.Guilds],
}) as YukiClient;

client.commands = new Collection();

// Carrega os comandos
const pastaComandos = path.join(__dirname, "commands");

async function carregarComandos() {
    const arquivos = fs.readdirSync(pastaComandos)
        .filter(nome => nome.endsWith(".js") || nome.endsWith(".ts"));

    for (const arquivo of arquivos) {
        const caminho = path.join(pastaComandos, arquivo);

        let comando;

        if (arquivo.endsWith(".js")) {
            comando = require(caminho);
        } else {
           comando = await import(pathToFileURL(caminho).href);
        }

        // Compatibilidade com CommonJS e TypeScript
        comando = comando.default ?? comando;

        if (comando.data && comando.execute) {
            client.commands.set(comando.data.name, comando);
            console.log(`Comando carregado: ${comando.data.name}`);
        }
    }
}

// Bot online
client.once(Events.ClientReady, bot => {
    console.log(`Bot online: ${bot.user.tag}`);
});

// Carrega o evento
const eventoInteraction = require(
    path.join(__dirname, "events", "interactionCreate.js")
);

eventoInteraction(client);

async function iniciarBot() {
    await carregarComandos();
    await client.login(process.env.DISCORD_TOKEN);
}

iniciarBot();
