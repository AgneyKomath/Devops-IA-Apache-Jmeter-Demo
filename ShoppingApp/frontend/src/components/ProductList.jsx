export default function ProductList({ products, addToCart }) {
    return (
        <div className="grid grid-cols-2 gap-4">
            {products.map((p) => (
                <div key={p.id} className="bg-white rounded-xl shadow-md p-4">
                    <h2 className="text-lg font-semibold">{p.name}</h2>
                    <p className="text-gray-600">₹{p.price}</p>
                    <button
                        onClick={() => addToCart(p)}
                        className="mt-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                    >
                        Add to Cart
                    </button>
                </div>
            ))}
        </div>
    );
}
