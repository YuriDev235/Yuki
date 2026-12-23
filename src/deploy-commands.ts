import dotenv from "dotenv";

dotenv.config({ path: "./config/.env" });
import { REST, Routes } from "discord.js";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Lista de comandos
const commands: any[] = [];

// Pasta dos comandos
const commandsPath = path.join(__dirname, "commands");

// Ler os arquivos
const files = fs.readdirSync(commandsPath)
    .filter(file => file.endsWith(".js") || file.endsWith(".ts"));

// Carregar os comandos
async function carregarComandos() {
    for (const file of files) {
        const caminho = path.join(commandsPath, file);

        let command: any;

        if (file.endsWith(".js")) {
            command = require(caminho);
        } else {
            command = await import(pathToFileURL(caminho).href);
        }

        command = command.default ?? command;

        if (command.data && command.execute) {
            commands.push(command.data.toJSON());
            console.log(`Comando encontrado: ${command.data.name}`);
        }
    }
}

// Registrar no Discord
const rest = new REST({ version: "10" })
    .setToken(process.env.DISCORD_TOKEN!);

async function main() {
    try {
        await carregarComandos();

        console.log("Registrando comandos...");

        await rest.put(
            Routes.applicationCommands(process.env.CLIENT_ID!),
            { body: commands }
        );

        console.log("Comandos registrados com sucesso!");
    } catch (error) {
        console.error("Erro ao registrar comandos:", error);
    }
}

main();
