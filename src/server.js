import app from "./app.js";
import config from "./config/config.js";
import connectToDb from "./config/db.js";

const port = config.PORT;

async function startServer() {
    try {
        await connectToDb();
        app.listen(port, function () {
            console.log(`Server is listening on port ${port}`);
        });
    } catch (error) {
        console.log(`Error in running the server: ${error}`);
        process.exit(1);
    }
}

startServer();
