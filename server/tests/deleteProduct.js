import Product from "../models/Product.js";

const deleteProductTest = async () => {
    const testProduct = await Product.create({
        name: 'Product',
        price: 1000,
        category: 'Category',
        description: 'Description',
        stockQuantity: 10
    });

    try {
        const req = await fetch(`https://product-management-app-e2b0.onrender.com/products/${testProduct._id}`,
            {
                method: 'DELETE'
            }
        );

        const result = await Product.findById(testProduct._id);

        if (result || !req.ok) {
            throw new Error('Delete Product Test Failed');
        }

        console.log('Delete Product Test Success');
    }

    catch (e) {
        throw e;
    }

    finally {
        await Product.findByIdAndDelete(testProduct._id);
    }
};

export default deleteProductTest;