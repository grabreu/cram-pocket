import { createMcpHandler, McpServer } from "@modelcontextprotocol/server";
import { registerListPacks } from "./features/list-packs";

const handler = createMcpHandler(() => {
  const server = new McpServer({
    name: "cram-pocket-mcp",
    version: "1.0.0",
  });

  registerListPacks(server);

  return server;
});

export default handler;
