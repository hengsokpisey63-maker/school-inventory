
const app = require("./src/app");
const pool = require("./src/config/db");

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        // Check PostgreSQL connection
        await pool.query("SELECT 1");

        console.log("PostgreSQL connected successfully!");

        // Start Express server
        app.listen(PORT, () => {
            console.log(`Server is running at http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("Unable to connect to PostgreSQL:", error.message);
        process.exit(1);
    }
};

startServer();
