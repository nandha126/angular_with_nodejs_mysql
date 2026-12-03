import { connection } from "./connection";

export async function initializeDatabase() {
    await connection.sync();
}

export {
    connection
};