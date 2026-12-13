import { memo, useState } from "react";
import { useProductForm } from "../context/ProductFormContext.jsx";
import InputField from "./ui/InputField.jsx";
import useProductActions from "../hooks/useProductActions.js";
import validateProductForm from "../utils/validateProductForm.js";
import '../styles/product-form.css';
import disableButton from "../utils/disableButton.js";
import { useProducts } from "../context/ProductsContext.jsx";

function ProductForm() {
    const { products } = useProducts();

    const {
        productForm,
        setProductForm,
        formOpened,
        setFormOpened
    } = useProductForm();

    const { saveProduct } = useProductActions();

    const [serverValidationErrors, setServerValidationErrors] = useState({});

    const validationErrors = validateProductForm(productForm);


    function clearProductForm() {
        setProductForm({
            name: '',
            price: 0,
            category: '',
            description: '',
            stockQuantity: 0
        });
    }


    function closeProductForm(e) {
        const elementClassList = e.target.classList;
        if (
            (elementClassList.contains('form-overlay') && e.type === 'click') ||
            (elementClassList.contains('product-form') && e.type === 'submit') ||
            (elementClassList.contains('form-close-btn') && e.type === 'click')
        ) {
            setFormOpened(false);
            setServerValidationErrors({});
            clearProductForm();
        }
    }


    function inputChangeHandler(e) {
        let { name, value, type } = e.target;

        if (type === 'number' && value) {
            value = Number(value);
        }

        // Removes server validation errors when there are changes in input fields
        if (Object.keys(serverValidationErrors).length != 0)
            setServerValidationErrors({});

        setProductForm((prev) => {
            return { ...prev, [name]: value }
        });
    }


    function productSubmitHandler(e) {
        e.preventDefault();
        disableButton(e.submitter);
        saveProduct(productForm)
            .then(() => {
                closeProductForm(e);
            })
            .catch((error) => {
                // Here error.cause contains errors object from server response.
                error.name = '';
                setServerValidationErrors(error.cause || error);
            });
    }


    // When form is not opened then don't render anything
    if (!formOpened) {
        return <></>;
    }


    const canUpdate = productForm.id ? true : false;

    let isExistingProductChanged = false;

    if (canUpdate) {
        const existingProduct = products.find(p => p.id === productForm.id);

        if (existingProduct)
            isExistingProductChanged = Object
                .keys(existingProduct)
                .some(k => existingProduct[k] !== productForm[k]);
    }


    const hasValidationErrors = validationErrors.name ||
        validationErrors.price ||
        validationErrors.description ||
        validationErrors.category ||
        validationErrors.stockQuantity;


    const isSubmitAllowed = !hasValidationErrors &&
        (canUpdate ? isExistingProductChanged : true);



    return <div className='form-overlay' onClick={closeProductForm}>
        <div className="form-container">
            <form className="product-form" onSubmit={productSubmitHandler}>
                <h2 className="product-form-heading">Product Form</h2>

                <button
                    type="button"
                    className="action-negative-btn form-close-btn">
                    Close
                </button>

                <InputField
                    label={'Product Name'}
                    type={'text'}
                    name={'name'}
                    id={'name'}
                    value={productForm.name}
                    changeHandler={inputChangeHandler}
                    errors={validationErrors.name || serverValidationErrors.name}
                ></InputField>

                <InputField
                    label={'Product Price'}
                    type={'number'}
                    name={'price'}
                    id={'price'}
                    value={productForm.price}
                    changeHandler={inputChangeHandler}
                    errors={validationErrors.price || serverValidationErrors.price}
                ></InputField>

                <InputField
                    label={'Category'}
                    type={'text'}
                    name={'category'}
                    id={'category'}
                    value={productForm.category}
                    changeHandler={inputChangeHandler}
                    errors={validationErrors.category || serverValidationErrors.category}
                ></InputField>

                <InputField
                    label={'Description'}
                    type={'text'}
                    name={'description'}
                    id={'description'}
                    value={productForm.description}
                    changeHandler={inputChangeHandler}
                    errors={validationErrors.description || serverValidationErrors.description}
                ></InputField>

                <InputField
                    label={'Stock Quantity'}
                    type={'number'}
                    name={'stockQuantity'}
                    id={'stockQuantity'}
                    value={productForm.stockQuantity}
                    changeHandler={inputChangeHandler}
                    errors={
                        validationErrors.stockQuantity ||
                        serverValidationErrors.stockQuantity ||
                        serverValidationErrors.message
                    }
                ></InputField>

                <button
                    className="action-neutral-btn"
                    type="button"
                    onClick={clearProductForm}>
                    Reset
                </button>

                <button
                    className="action-positive-btn form-submit-btn"
                    type="submit"
                    disabled={!isSubmitAllowed}>
                    {canUpdate ? 'Update Product' : 'Add Product'}
                </button>
            </form>
        </div>
    </div>;
}

export default memo(ProductForm);