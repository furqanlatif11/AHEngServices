// backup.js
import { exec } from "child_process";
import path from "path";
import fs from "fs";


// Get Prisma DATABASE_URL
const databaseUrl = "postgres://6052ab54def30a878469338273d1096b404dc2d477c478692fa7000040c5d518:sk_DYn7bH_ZQgXDK-7L14Nol@db.prisma.io:5432/?sslmode=require"


if (!databaseUrl) {
  console.error("DATABASE_URL is not set in your .env file!");
  process.exit(1);
}

// Define backup file name
const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
const backupFile = path.join(process.cwd(), `backup-${timestamp}.sql`);

// Build pg_dump command
// For PostgreSQL
const command = `pg_dump "${databaseUrl}" -F c -b -v -f "${backupFile}"`;

console.log("Starting database backup...");

exec(command, (error, stdout, stderr) => {
  if (error) {
    console.error(`Backup failed: ${error.message}`);
    return;
  }
  if (stderr) {
    console.error(`pg_dump error: ${stderr}`);
  }
  console.log(`Backup successful! File created at: ${backupFile}`);
});

