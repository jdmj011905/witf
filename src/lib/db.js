
import Database from "better-sqlite3";
import path from "path";


const dbPath = path.join(process.cwd(), "src", "db", "whenisthefight");


export const db= new Database(dbPath);
