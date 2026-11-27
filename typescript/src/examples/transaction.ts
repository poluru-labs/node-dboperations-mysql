import DbOperations from "../../DbOperations";

const db = new DbOperations({
  host: "localhost",
  user: "root",
  password: "password",
  database: "my_db",
});

async function run() {
  const connection = await db.connect();

  try {
    await connection.beginTransaction();

    await connection.execute(
      "INSERT INTO users (name, email, status, role) VALUES (?, ?, ?, ?)",
      ["Priya Sharma", "priya@example.com", "active", "manager"]
    );

    await connection.execute(
      "UPDATE users SET role = ? WHERE email = ?",
      ["admin", "priya@example.com"]
    );

    await connection.commit();
    console.log("Transaction committed successfully.");
  } catch (error) {
    await connection.rollback();
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Transaction example failed:", message);
  } finally {
    await db.close();
  }
}

run();
