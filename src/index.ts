import { Client, Events, GatewayIntentBits } from 'discord.js'
import dotenv from 'dotenv'

dotenv.config()
const token = process.env.DISCORD_BOT_TOKEN

const client = new Client({ intents: [GatewayIntentBits.Guilds] })

client.once(Events.ClientReady, (readyClient) => {
	console.log(`Подключено! ${readyClient.user.tag}`)
})

client.login(token)
