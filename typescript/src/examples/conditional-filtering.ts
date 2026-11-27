import DbOperations from "../../DbOperations";

const db = new DbOperations({
  host: "localhost",
  user: "root",
  password: "password",
  database: "my_db",
});

async function run() {
  try {
    await db.connect();

    db.setResultsPerPage(20);
    db.setOrderBy("created_at DESC");

    const activeUsers = await db.selectQuery("users", { status: "active" });
    const shortlistedUsers = await db.selectQuery("users", {
      status: "active",
      role: "editor",
    });

    console.log("Active users:", activeUsers);
    console.log("Active editors:", shortlistedUsers);

    const recentUsers = await db.query<{ id: number; name: string; email: string }[]>(
      "SELECT id, name, email FROM users WHERE created_at >= ? ORDER BY created_at DESC LIMIT 10",
      ["2026-01-01 00:00:00"]
    );

    console.log("Recently created users:", recentUsers);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Conditional filtering example failed:", message);
  } finally {
    await db.close();
  }
}

run();
