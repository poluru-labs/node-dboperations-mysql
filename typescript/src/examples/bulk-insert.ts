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

    const usersToInsert = [
      { name: "Ava Johnson", email: "ava@example.com", status: "active", role: "admin" },
      { name: "Leo Martin", email: "leo@example.com", status: "active", role: "editor" },
      { name: "Nia Patel", email: "nia@example.com", status: "inactive", role: "viewer" },
      { name: "Omar Ali", email: "omar@example.com", status: "active", role: "editor" },
    ];

    for (const user of usersToInsert) {
      const insertResult = await db.insertQuery("users", user);
      console.log("Inserted user:", user.email, insertResult);
    }

    const insertedUsers = await db.selectQuery("users", { status: "active" });
    console.log("Active users after bulk insert:", insertedUsers);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Bulk insert example failed:", message);
  } finally {
    await db.close();
  }
}

run();
