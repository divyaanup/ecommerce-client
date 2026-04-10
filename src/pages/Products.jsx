import { useState, useEffect } from 'react';
import apiClient from '../api/axios';

export default function Products() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        apiClient.get('/products')
            .then(res => {
                setProducts(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch products", err);
                setLoading(false);
            });
    }, []);

    const addToCart = (product) => {
        let cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const existing = cart.find(item => item.product_id === product.id);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({
                product_id: product.id,
                name: product.name,
                price: product.price,
                quantity: 1
            });
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        alert(`${product.name} added to cart!`);
    };

    if (loading) return <div className="text-center mt-10">Loading products...</div>;

    return (
        <div>
            <h1 className="text-2xl font-bold mb-6 text-gray-900">Latest Products</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.map((product) => (
                    <div key={product.id} className="bg-white group rounded-lg border border-gray-200 p-4 shadow-sm hover:shadow-md transition">
                        <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-md bg-gray-200 lg:aspect-none lg:h-64 mb-4 flex items-center justify-center">
                            {product.image ? (
                                <img src={product.image} alt={product.name} className="h-full w-full object-cover object-center lg:h-full lg:w-full" />
                            ) : (
                                <span className="text-gray-400">No Image</span>
                            )}
                        </div>
                        <div>
                            <h3 className="text-sm text-gray-700">{product.name}</h3>
                            <p className="mt-1 text-sm text-gray-500">{product.category?.name}</p>
                            <p className="mt-1 font-medium text-gray-900">${product.price}</p>
                        </div>
                        <button
                            onClick={() => addToCart(product)}
                            className="mt-4 w-full rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                        >
                            Add to Cart
                        </button>
                    </div>
                ))}
            </div>
            {products.length === 0 && <p className="text-center mt-10 text-gray-500">No products found.</p>}
        </div>
    );
}
