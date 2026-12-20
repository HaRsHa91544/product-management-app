import addProductTest from "./addProduct.js";
import updateProductTest from "./updateProduct.js";
import deleteProductTest from "./deleteProduct.js";

const testsRunner = async () => {
    let passed = 0, failed = 0;

    const tests = [addProductTest, updateProductTest, deleteProductTest];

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