
require('dotenv').config({ path: 'config/.env' });

const { REST, Routes } = require('discord.js');
const fs = require('node:fs');
const path = require('node:path');

// Lista de comandos
const commands = [];

// Pasta dos comandos
const commandsPath = path.join(__dirname, 'commands');

// Ler os arquivos
const files = fs.readdirSync(commandsPath)
    .filter(file => file.endsWith('.js'));

// Carregar os comandos
for (const file of files) {
    const command = require(path.join(commandsPath, file));

    if (command.data && command.execute) {
        commands.push(command.data.toJSON());
        console.log(`Comando encontrado: ${command.data.name}`);
    }
}

// Registrar no Discord
const rest = new REST({ version: '10' })
    .setToken(process.env.DISCORD_TOKEN);

async function main() {
    try {
        console.log('Registrando comandos...');

        await rest.put(
            Routes.applicationCommands(process.env.CLIENT_ID),
            { body: commands }
        );

        console.log('Comandos registrados com sucesso! 🌸');
    } catch (error) {
        console.error('Erro ao registrar comandos:', error);
    }
}

main();
