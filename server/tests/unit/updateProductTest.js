const updateProductUnitTest = async () => {
    const updatedProduct = {
        name: 'Laptop Stand',
        price: 110,
        category: 'Accessories',
        description: 'Adjustable laptop stand designed for comfortable viewing.',
        stockQuantity: 0
    };

    const id = '6ad4cf57dad018340392bf84';

    const req = await fetch(`http://localhost:6969/products/${id}`, {
        method: 'PATCH',
        headers: {
            'Content-type': 'application/json'
        },
        body: JSON.stringify(updatedProduct)
    });

    if (req.status !== 400)
        throw new Error('Update product test failed');
};

export default updateProductUnitTest;