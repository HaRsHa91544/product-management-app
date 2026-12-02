const getUpdatedFields = (existingProducts, updatedProduct) => {
    const existingProduct = existingProducts.find(p => p.id === updatedProduct.id);

    const updatedFields = {};

    updatedFields.id = updatedProduct.id;

    if (existingProduct) {
        Object.keys(existingProduct)
            .forEach(k => {
                if (existingProduct[k] !== updatedProduct[k]) {
                    updatedFields[k] = updatedProduct[k];
                }
            });
    }

    return updatedFields;
};

export default getUpdatedFields;