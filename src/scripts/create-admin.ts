import bcrypt from "bcrypt";
import pool from "../config/database.ts";

async function createAdmin() {
  const name = "Administrator";
  const email = "admin@makery.com";
  const password = "MakeryAdmin123!";

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    await pool.execute(
      `INSERT INTO users (name, email, password, role)
       VALUES (?, ?, ?, 'admin')`,
      [name, email, hashedPassword]
    );

    console.log("Akun admin berhasil dibuat.");
    console.log("Email:", email);
    console.log("Password:", password);
  } catch (error) {
    console.error("Gagal membuat admin:", error);
  } finally {
    await pool.end();
  }
}

createAdmin();