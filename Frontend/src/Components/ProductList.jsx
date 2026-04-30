const ProductList = ({ products, onDelete, onEdit }) => {
    return (
        <div>
            <h2>Products</h2>

            {products.map((p) => (
                <div key={p._id}>
                    <strong>{p.productName}</strong> - ₹{p.cost}
                    <br />
                    Expiry: {new Date(p.expiryDate).toLocaleDateString()}
                    <br />
                    Stock: {p.stockCount}

                    <br />

                    <button onClick={() => onEdit(p)}>
                        Edit
                    </button>

                    <button onClick={() => onDelete(p._id)}>
                        Delete
                    </button>
                </div>
            ))}
        </div>
    );
};

export default ProductList;