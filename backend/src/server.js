import { app, ready } from "./app.js";
import { env } from "./config/env.js";

await ready;

app.listen(env.port, () => {
  console.log(`Task-Flow API running at http://localhost:${env.port}`);
});
