import { useState, useEffect } from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

function App() {
    const [products, setProducts] = useState([]);
    const [cart, setCart] = useState([]);

    useEffect(() => {
        fetch("http://localhost:4000/api/products")
            .then((res) => res.json())
            .then((data) => setProducts(data));
    }, []);

    const addToCart = (product) => {
        const existingProduct = cart.find((item) => item.id === product.id);

        if (existingProduct) {
            setCart(
                cart.map((item) =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                )
            );
        } else {
            setCart([...cart, { ...product, quantity: 1 }]);
        }
    };

    const placeOrder = async () => {
        if (cart.length === 0) return;

        try {
            const orderItems = cart.map((item) => ({
                id: item.id,
                qty: item.quantity,
            }));

            const response = await fetch("http://localhost:4000/api/orders", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    items: orderItems,
                }),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            alert("Order placed successfully!");
            setCart([]);
        } catch (err) {
            console.error("Failed to place order:", err);
            alert("Failed to place order. Please try again.");
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <h1 className="text-3xl font-bold mb-6 text-center">Agney Shopping App</h1>
            <div className="grid grid-cols-3 gap-6">
                <div className="col-span-2">
                    <ProductList products={products} addToCart={addToCart} />
                </div>
                <div>
                    <Cart cart={cart} placeOrder={placeOrder} />
                </div>
            </div>
        </div>
    );
}

export default App;
