import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

const server = new McpServer({
    name: 'Weather Data Fetcher',
    version: '1.0.0',
    capabilities: {
        resources: {},
        tools: {},
        prompts: {},
    }
});

async function getWeatherDataByCity(city = '') {
console.log("city--------", city);

    if (city.toLowerCase() == 'patiala') {
        return { temp: '30°C', forecast: 'Chances of high rain' };
    }
    if (city.toLowerCase() == 'delhi') {
        return { temp: '40°C', forecast: 'Chances of high warmth' };
    }
    return { temp: null, error: 'Unable to get data for the specified city' };
}

server.tool(
  'getWeatherDataByCityName',
  {
    city: z.string(),
  }, {
    title:"data",
    readOnlyHint: false,
    destructiveHint: false,
    idempotentHint:false,
    openWorldHint:true
  },
  async ({ city }) => {

    const weatherData = await getWeatherDataByCity(city);

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(weatherData),
        },
      ],
    };
  }
);


async function init() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
  console.error('MCP server is running...'); 
}

init();




