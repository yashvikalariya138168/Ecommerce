const http = require("http");
const { app } = require("./server");
const { connectToDatabase } = require("./lib/db");

const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;

async function main() {
  await connectToDatabase();

  const server = http.createServer(app);
  server.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`API listening on http://localhost:${PORT}`);
  });
}

main().catch((err) => {
  // eslint-disable-next-line no-console
  console.error("Fatal startup error:", err);
  process.exit(1);
});

