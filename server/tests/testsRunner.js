import addProductTest from "./integration/addProduct.js";
import updateProductTest from "./integration/updateProduct.js";
import deleteProductTest from "./integration/deleteProduct.js";
import updateProductUnitTest from "./unit/updateProductTest.js";

const testsRunner = async () => {
    let passed = 0, failed = 0;

    const tests = [addProductTest, updateProductTest, deleteProductTest, updateProductUnitTest];

    for (const test of tests) {
        try {
            await test();
            passed++;
        }
        catch (e) {
            failed++;
        }
    }

    console.log('Total tests: ', passed + failed);
    console.log('Tests passed: ', passed);
    console.log('Tests failed: ', failed);
};

export default testsRunner;