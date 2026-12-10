// This file is meant to initialize the db with its base schema and provide functions to interact with it

import Database from "better-sqlite3";
import { exit } from "node:process";
import { createHash } from "node:crypto";

/* 
Note: This will create the .db file in the same directory as database.ts when running directly,
The proper way to run this is from the context of a npm script, that will create the file from the root directory
*/
const db = new Database("app.db");

// Run the schema through the db client
try {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
        username TEXT UNIQUE,
        email TEXT UNIQUE,
        password_hash TEXT UNIQUE
    );
    `);
} catch (error: any) {
  // I don't know how to parse errors from better-sqlite yet, so this will do for now
  console.error("Error during creation of db file" + error);
  exit(1);
}

export function checkUser(email: string, password: string) {
  // This function verifies that a user row exists within the users table of the database
  if (!email || !password) return false;
  try {
    // Compute a sha256 hash of the password before checking
    const password_hash = createHash("sha256").update(password).digest("hex");

    // This is bad but I forgot how to do this properly
    const row: any = db
      .prepare("SELECT * FROM users WHERE email = ? AND password_hash = ?")
      .get(email, password_hash);

    if (!row) return false;
    else return true;
  } catch (error: any) {
    console.error(
      `Error when checking user ${email} with password ${password}, ${error}`,
    );
    return false; // We are working under the assumption that the error was produced the user was present
  }
}

export function addUser(username: string, email: string, password: string) {
  // This function insert a new user into the users TABLE, and indicates a success or failure with true or false
  if (!email || !password || !username) {
    console.error("Must provide all required fields");
    return false;
  }

  try {
    const password_hash = createHash("sha256").update(password).digest("hex"); // This is a placeholder for an actual hashing process

    const stmt = db
      .prepare(
        "INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)",
      )
      .run(username, email, password_hash);

    if (!stmt) return false;
    else return true;
  } catch (error: any) {
    console.error(
      `Error when creating user with username: ${username}, email: ${email}, password: ${password} ${error}`,
    );
  }
}
