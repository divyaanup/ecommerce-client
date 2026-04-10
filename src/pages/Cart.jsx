import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import apiClient from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Cart() {
    const [cart, setCart] = useState([]);
    const [placingOrder, setPlacingOrder] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        setCart(JSON.parse(localStorage.getItem('cart') || '[]'));
    }, []);

    const removeFromCart = (productId) => {
        const newCart = cart.filter(item => item.product_id !== productId);
        setCart(newCart);
        localStorage.setItem('cart', JSON.stringify(newCart));
    };

    const handleCheckout = async () => {
        if (!user) {
            navigate('/login');
            return;
        }

        setPlacingOrder(true);
        setError('');
        try {
            await apiClient.post('/orders', { items: cart });
            setSuccess('Order placed successfully! Check your email for confirmation.');
            setCart([]);
            localStorage.removeItem('cart');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to place order.');
        } finally {
            setPlacingOrder(false);
        }
    };

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    return (
        <div className="max-w-3xl mx-auto py-8">
            <h1 className="text-2xl font-bold mb-6 text-gray-900">Shopping Cart</h1>
            {success ? (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-4">
                    {success}
                </div>
            ) : null}
            {error ? (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4">
                    {error}
                </div>
            ) : null}

            {cart.length === 0 && !success ? (
                <div className="text-center py-10">
                    <p className="text-gray-500 mb-4">Your cart is empty.</p>
                    <Link to="/" className="text-indigo-600 hover:text-indigo-500 font-medium">Continue Shopping</Link>
                </div>
            ) : null}

            {cart.length > 0 && (
                <div className="bg-white shadow-sm overflow-hidden sm:rounded-lg">
                    <ul className="divide-y divide-gray-200">
                        {cart.map((item) => (
                            <li key={item.product_id} className="flex px-6 py-4 items-center justify-between">
                                <div>
                                    <h4 className="text-lg font-medium text-gray-900">{item.name}</h4>
                                    <p className="text-gray-500 text-sm">Qty: {item.quantity} x ${item.price}</p>
                                </div>
                                <button
                                    onClick={() => removeFromCart(item.product_id)}
                                    className="text-red-600 hover:text-red-500 text-sm font-medium"
                                >
                                    Remove
                                </button>
                            </li>
                        ))}
                    </ul>
                    <div className="border-t border-gray-200 px-6 py-4 flex justify-between items-center bg-gray-50">
                        <span className="text-lg font-bold text-gray-900">Total: ${total.toFixed(2)}</span>
                        <button
                            onClick={handleCheckout}
                            disabled={placingOrder}
                            className="rounded-md bg-indigo-600 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-indigo-500 disabled:opacity-50"
                        >
                            {placingOrder ? 'Processing...' : 'Checkout'}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
