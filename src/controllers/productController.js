import * as productService from "../services/productService.js";

export const getAll = async (req, res) => {
    try{
        const products = await productService.getAllProducts();
        res.json(products);
    }catch(error){
        console.error(error);
        res.status(500).json({ message: "Ошибка при получении списка продуктов" });
    }
};

// export async function getAllProducts() {
//     const result = await pool.query(`
//         SELECT * FROM products
//         WHERE is_deleted = FALSE
//         ORDER BY id DESC
//     `);
//     res.json(result.rows);
// }

export const getById = async (req, res) => {
    try{
        const product = await productService.getProductById(req.params.id);
        if(!product){
            return res.status(404).json({ message: "Продукт не найден" });
        }
        res.json(product);
    }catch(error){
        res.status(500).json({ message: "Ошибка при получении продукта" });
    }
};

export const create = async (req, res) => {
  try {
    const product = await productService.createProduct(req.body);
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: "Ошибка при создании продукта" });
  }
};

export const update = async (req, res) => {
  try {
    const product = await productService.updateProduct(req.params.id, req.body);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Error updating product" });
  }
};

export const remove = async (req, res) => {
  try {
    const product = await productService.deleteProduct(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json({ message: "Deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting product" });
  }
};