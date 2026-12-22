import Product from "../../models/Product.js";

const updateProductTest = async () => {
    let createdProduct;
    try {
        const testProduct = {
            name: 'product',
            price: 100,
            category: 'category',
            description: 'description',
            stockQuantity: 10
        };

        const testUpdatedProduct = {
            name: 'updated product',
            price: 10000,
            category: 'updated category',
            description: 'updated description',
            stockQuantity: 100
        };

        createdProduct = await Product.create(testProduct);

        const req = await fetch(`https://product-management-app-e2b0.onrender.com/products/${createdProduct._id}`, {
            method: 'PATCH',
            headers: {
                'Content-type': 'application/json'
            },
            body: JSON.stringify(testUpdatedProduct)
        });

        if (!req.ok) {
            throw new Error('Update product test failed');
        }

        const result = await Product.findById(createdProduct._id);

        if (!result) {
            throw new Error('Update product test failed');
        }

        const isUpdateSuccess = Object.keys(testUpdatedProduct).every(k => result[k] === testUpdatedProduct[k]);

        if (!isUpdateSuccess) {
            throw new Error('Update product test failed');
        }
    }
    catch (e) {
        throw e;
    }
    finally {
        await Product.findByIdAndDelete(createdProduct?._id);
    }
};

export default updateProductTest;