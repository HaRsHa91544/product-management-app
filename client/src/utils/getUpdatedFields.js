const getUpdatedFields = (existingProducts, updatedProduct) => {
    const existingProduct = existingProducts.find(p => p.id === updatedProduct.id);

    const updatedFields = {};

    updatedFields.id = updatedProduct.id;

    let isExistingProductChanged = false;

    if (existingProduct) {
        Object.keys(existingProduct)
            .forEach(k => {
                if (existingProduct[k] !== updatedProduct[k]) {
                    isExistingProductChanged = true;
                    updatedFields[k] = updatedProduct[k];
                }
            });
    }

    if (isExistingProductChanged)
        return updatedFields;
    
    return null;
};

export default getUpdatedFields;