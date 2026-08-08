const fs = require("fs");
const path = require("path");
const pool = require("./db");

async function importProducts() {
    try {
        const filePath = path.join(__dirname, "data", "products.json");
        const products = JSON.parse(fs.readFileSync(filePath, "utf8"));

        for (const product of products) {
            await pool.query(
                `
                INSERT INTO products
                (name, description, price, image, category, stock)
                VALUES ($1, $2, $3, $4, $5, $6)
                `,
                [
                    product.name,
                    product.description.join(", "), // arays to text
                    product.price,
                    product.image,
                    product.category,
                    0 // default stock
                ]
            );
        }

        console.log(`Imported ${products.length} products.`);
    } catch (err) {
        console.error(err);
    } finally {
        await pool.end();
    }
}

importProducts();