import Product from "../../models/Product.js";

const addProductTest = async () => {
    let createdProduct;
    try {
        const testProduct = {
            name: 'product',
            price: 100,
            category: 'category',
            description: 'description',
            stockQuantity: 10
        };

        const req = await fetch('https://product-management-app-e2b0.onrender.com/products', {
            method: 'POST',
            headers: {
                'Content-type': 'application/json'
            },
            body: JSON.stringify(testProduct)
        });

        if (!req.ok) {
            throw new Error('Add product test failed');
        }

        const res = await req.json();

        createdProduct = res.data;

        const result = await Product.findById(createdProduct.id);

        if (!result) {
            throw new Error('Add product test failed');
        }
    }
    catch (e) {
        throw e;
    }
    finally {
        await Product.findByIdAndDelete(createdProduct?.id);
    }
};

export default addProductTest;