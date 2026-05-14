import initSqlJs from "sql.js";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { env } from "../config/env.js";

let db;
let SQL;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function resolveDatabasePath() {
  return env.databaseUrl.replace(/^sqlite:\/\//, "");
}

function resolveWasmFile(file) {
  return path.resolve(__dirname, "../../node_modules/sql.js/dist", file);
}

export async function getDb() {
  if (!SQL) {
    SQL = await initSqlJs({ locateFile: resolveWasmFile });
  }

  if (!db) {
    const dbPath = resolveDatabasePath();
    if (dbPath === ":memory:") {
      db = new SQL.Database();
    } else {
      fs.mkdirSync(path.dirname(dbPath), { recursive: true });
      if (fs.existsSync(dbPath)) {
        const fileBuffer = fs.readFileSync(dbPath);
        db = new SQL.Database(fileBuffer);
      } else {
        db = new SQL.Database();
      }
    }
  }

  return db;
}

export function persistDb() {
  const dbPath = resolveDatabasePath();
  if (!db || dbPath === ":memory:") return;
  const data = db.export();
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  fs.writeFileSync(dbPath, Buffer.from(data));
}

export function closeDb() {
  if (db) {
    persistDb();
    db.close();
    db = undefined;
  }
}
