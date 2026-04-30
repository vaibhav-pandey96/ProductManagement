import { useEffect } from "react";
import { useState } from "react";

const ProductForm = ({ onAdd, editingProduct }) => {
    const [form, setForm] = useState({
        productName: "",
        cost: "",
        expiryDate: "",
        stockCount: ""
    });

    useEffect(()=>{
        if(editingProduct){
            setForm({
                productName: editingProduct.productName,
                cost: editingProduct.cost,
                expiryDate: editingProduct.expiryDate?.split("T")[0],
                stockCount: editingProduct.stockCount
            });
        }
    },[editingProduct])

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onAdd({
            ...form,
            cost: Number(form.cost),
            stockCount: Number(form.stockCount)
        });

        setForm({
            productName: "",
            cost: "",
            expiryDate: "",
            stockCount: ""
        });
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                name="productName"
                placeholder="Product Name"
                value={form.productName}
                onChange={handleChange}
                required
            />

            <input
                name="cost"
                placeholder="Cost"
                value={form.cost}
                onChange={handleChange}
                required
            />

            <input
                type="date"
                name="expiryDate"
                value={form.expiryDate}
                onChange={handleChange}
                required
            />

            <input
                name="stockCount"
                placeholder="Stock"
                value={form.stockCount}
                onChange={handleChange}
                required
            />

            <button type="submit">Add Product</button>
        </form>
    );
};

export default ProductForm;