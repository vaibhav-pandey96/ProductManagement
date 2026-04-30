import { useEffect, useState } from "react";
import {
    getProducts,
    addProduct,
    deleteProduct,
    updateProduct
} from "../productApi";

import ProductForm from "../Components/ProductForm";
import ProductList from "../Components/ProductList";

const ProductPage = () => {
    const [products, setProducts] = useState([]);
    const [editingProduct, setEditingProduct] = useState(null);

    const fetchProducts = async () => {
        const res = await getProducts();
        setProducts(res.data);
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    // ADD or UPDATE
    const handleSubmit = async (data) => {
        if (editingProduct) {
            await updateProduct(editingProduct._id, data);
            setEditingProduct(null);
        } else {
            await addProduct(data);
        }
        fetchProducts();
    };

    const handleDelete = async (id) => {
        await deleteProduct(id);
        fetchProducts();
    };

    const handleEdit = (product) => {
        setEditingProduct(product);
    };

    return (
        <div>
            <h1>Product Manager</h1>

            <ProductForm
                onAdd={handleSubmit}
                editingProduct={editingProduct}
            />

            <ProductList
                products={products}
                onDelete={handleDelete}
                onEdit={handleEdit}
            />
        </div>
    );
};

export default ProductPage;