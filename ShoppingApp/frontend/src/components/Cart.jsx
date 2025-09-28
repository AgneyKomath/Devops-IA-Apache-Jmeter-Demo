export default function Cart({ cart, placeOrder }) {
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <div className="bg-white rounded-xl shadow-md p-4">
            <h2 className="text-xl font-bold mb-4">Cart</h2>
            {cart.length === 0 ? (
                <p className="text-gray-500">No items in cart</p>
            ) : (
                <ul className="space-y-2">
                    {cart.map((item) => (
                        <li key={item.id} className="flex justify-between border-b pb-1">
                            <span>
                                {item.name} x {item.quantity}
                            </span>
                            <span>₹{item.price * item.quantity}</span>
                        </li>
                    ))}
                </ul>
            )}
            <div className="mt-4 font-bold">Total: ₹{total}</div>
            <button
                onClick={placeOrder}
                disabled={cart.length === 0}
                className="mt-4 w-full px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:bg-gray-400"
            >
                Place Order
            </button>
        </div>
    );
}
