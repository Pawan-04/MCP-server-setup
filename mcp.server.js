import { McpServer, StdioServerTransport } from '@modelcontextprotocol/server';
import {z} from 'zod/v4';


// mcp server creation
const server = new McpServer({
    name: 'demo-server', version: '1.0.0' 
    });


    // register tool
    //method('xyz',{},function)
    
server.registerTool('add',
  {
    title:"Add two numbers",
    description: 'Add two num together',
    inputSchema: z.object({
  a: z.number().describe("First number"),
  b: z.number().describe("Second number")
})
  },
  async ({ a,b }) => {
    return{
    content: [{ type: 'text', text: String(a+b) }],
  }
  },
);
// start recieving messages on stdin and sending messages on stdout

async function main() {
    try{
  const transport = new StdioServerTransport();
  await server.connect(transport);
  //console.log("establishded")
    }
    catch(err){
        //console.log("error")
    }
}

main();