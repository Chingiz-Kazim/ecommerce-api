import { createProductsTable } from "./product.js";
import { createUsersTable } from "./user.js";
import { createOrderTables } from "./order.js";


export async function initModels() {
    await createProductsTable();
    await createUsersTable();
    await createOrderTables();
}