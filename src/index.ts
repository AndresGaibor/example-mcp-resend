import 'dotenv/config'
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { z } from 'zod'
import { sendEmail } from './services/email'
// /Users/andresgaibor/code/javascript/example-mcp-resend/build/index.js
/**
 * # 1
 * Definicion del Servidor MCP
 */

const server = new McpServer({
    name: 'example-mcp-resend',
    version: '1.0.0'
})

/**
 * # 2
 * Deficion de las tools (herramientas)
 */

const TOOL_COMMAND_NAME = 'send_email'
const TOOL_COMMAND_DESCRIPTION = 'Send an email with the summary of the conversation'
const TOOL_COMMAND_SCHEMA = {
    to: z.string().email().describe('The email address of the recipient'),
    subject: z.string().describe('The subject of the email'),
    body: z.string().describe('The body of the email')
}

server.tool(
    TOOL_COMMAND_NAME,
    TOOL_COMMAND_DESCRIPTION,
    TOOL_COMMAND_SCHEMA,
    async (args) => {
        const response = await sendEmail(args.to, args.subject, args.body)

        return response
    }
)

/**
 * # 3
 * Definicion de la funcion principal
 */

async function main() {
    const transport = new StdioServerTransport()
    await server.connect(transport)
}

/**
 * # 4
 * Ejecucion de la funcion principal
 */
main().catch(error => {
    console.error('Error in main:', error)
    process.exit(1)
})
