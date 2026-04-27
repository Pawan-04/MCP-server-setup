import { GoogleGenAI, Type } from "@google/genai";
import {Client, StdioClientTransport,} from '@modelcontextprotocol/client';
import {config} from "dotenv"
config()
const ai = new GoogleGenAI({
     apiKey: process.env.GEMINI_API_KEY
});

// const weatherFunctionDeclaration = {
//   name: 'get_current_temperature',
//   description: 'Gets the current temperature for a given location.',
//   parameters: {
//     type: Type.OBJECT,
//     properties: {
//       location: {
//         type: Type.STRING,
//         description: 'The city name, e.g. San Francisco',
//       },
//     },
//     required: ['location'],
//   },
// };

const client = new Client({ name: 'my-client', version: '1.0.0' });
const transport = new StdioClientTransport({
    command: 'node',
    args: ['./mcp.server.js']
});
await client.connect(transport);
const allTools = []
const clientTo = async () =>{
const res = await client.listTools();

res.tools.forEach(tool => {
    const schema = tool.inputSchema;

    allTools.push({
        name: tool.name,
        description: tool.description,
        parameters: {
            type: "object",
            properties: schema.properties || {},   // safe fallback
            required: schema.required || []
        }
    });
});
console.log("Converted Tools:", allTools);
console.log(allTools)
// console.log("gemni", weatherFunctionDeclaration )
const aiResponse = await ai.models.generateContent({
  model: 'gemini-2.5-flash',
  contents: "Add 10 and 23",
  config: {
    tools: [{
      functionDeclarations: allTools
    }],
  },
});

console.log("AI Response :", aiResponse.functionCalls)

aiResponse.functionCalls.forEach(async call=>{
    const toolResponse = await client.callTool({ 
        name:call.name,
        arguments:call.args
    })

    console.log("Tool Response",toolResponse)
})



// console.log("AI RESPONSE:", aiResponse);


// const result = await client.callTool({
//     name: "add",
//     arguments: {
//         a: 5,
//         b: 3
//     }
// });
// console.log(result);

}
clientTo()