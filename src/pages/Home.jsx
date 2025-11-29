import React, { useEffect, useState } from "react";
import ProductCard from "../components/cards/ProductCard";

const Home = () => {
    const [products, setProducts] = useState([]);

    // Load Products
    useEffect(() => {
        fetch('/products.json')
            .then(res => res.json())
            .then(data => setProducts(data));
    }, []);

    // Add to Cart
    const addProductToCart = (product) => {
        let cartItems = JSON.parse(localStorage.getItem("cartItems") || "[]");
        
        const existingItem = cartItems.find(item => item.id === product.id);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cartItems.push({ ...product, quantity: 1 });
        }

        localStorage.setItem("cartItems", JSON.stringify(cartItems));

        // 🔔 Update Navbar Cart Count
        const event = new Event("cartUpdated");
        window.dispatchEvent(event);
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-6">Welcome to Shop Ease</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        onAddToCart={addProductToCart}
                    />
                ))}
            </div>
        </div>
    );
};

export default Home;
