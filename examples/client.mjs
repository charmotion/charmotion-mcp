// Connect to the Charmotion MCP server, list its tools and search the guides. Node 18 or newer, no dependencies.
//   node examples/client.mjs "transparent video on a website"
// Tools other than find_animation_guide need a signed-in account: use an MCP client with OAuth (Claude, Cursor, VS Code, Codex).
const MCP = "https://charmotion.app/mcp";
let id = 0;
async function rpc(method, params) {
  const res = await fetch(MCP, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
    body: JSON.stringify({ jsonrpc: "2.0", id: ++id, method, params }),
  });
  const msg = await res.json();
  if (msg.error) throw new Error(msg.error.message);
  return msg.result;
}

const query = process.argv[2] || "rive vs lottie";

const hello = await rpc("initialize", { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "charmotion-example", version: "1.0.0" } });
console.log(`Connected to ${hello.serverInfo.title} ${hello.serverInfo.version}\n`);

const { tools } = await rpc("tools/list", {});
console.log(`${tools.length} tools: ${tools.map((t) => t.name).join(", ")}\n`);

const found = await rpc("tools/call", { name: "find_animation_guide", arguments: { query } });
console.log(found.content[0].text);
