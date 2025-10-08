import { createProductsTable } from "./product.js";
import { createUsersTable } from "./user.js";


export async function initModels() {
    await createProductsTable();
    await createUsersTable();
}