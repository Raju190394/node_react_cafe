import React, { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus } from 'lucide-react';
import api from '../services/api';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, clearCart, totalAmount } = useContext(CartContext);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleCheckout = async () => {
        if (!user) {
            alert('Please login to place an order');
            navigate('/login');
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const orderItems = cartItems.map((item) => ({
                menuItemId: item.id,
                quantity: item.quantity,
                price: item.price,
            }));

            await api.post('/orders', { items: orderItems });
            clearCart();
            alert('Order placed successfully!');
            navigate('/orders');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to place order');
        } finally {
            setLoading(false);
        }
    };

    if (cartItems.length === 0) {
        return (
            <div className="text-center py-20">
                <p className="text-gray-600 mb-4">Your cart is empty.</p>
                <Link to="/menu" className="bg-primary text-white px-4 py-2 rounded-full hover:bg-secondary transition">
                    Browse Menu
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h2 className="text-3xl font-bold text-center text-text mb-8">Your Cart</h2>
            {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-center">{error}</div>}
            <div className="space-y-4">
                {cartItems.map((item) => (
                    <div key={item.id} className="flex items-center bg-white p-4 rounded-xl shadow-md">
                        {item.imagePath && (
                            <img
                                src={`http://localhost:5000/${item.imagePath}`}
                                alt={item.name}
                                className="w-20 h-20 object-cover rounded mr-4"
                            />
                        )}
                        <div className="flex-1">
                            <h3 className="font-semibold text-text">{item.name}</h3>
                            <p className="text-gray-600">${item.price}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                            <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="p-1 bg-gray-200 rounded hover:bg-gray-300"
                                disabled={item.quantity <= 1}
                            >
                                <Minus size={16} />
                            </button>
                            <span className="px-2">{item.quantity}</span>
                            <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="p-1 bg-gray-200 rounded hover:bg-gray-300"
                            >
                                <Plus size={16} />
                            </button>
                        </div>
                        <button
                            onClick={() => removeFromCart(item.id)}
                            className="p-2 text-red-600 hover:text-red-800 ml-4"
                        >
                            <Trash2 size={20} />
                        </button>
                    </div>
                ))}
            </div>
            <div className="mt-8 text-right">
                <p className="text-xl font-bold text-primary">Total: ${totalAmount.toFixed(2)}</p>
                <button
                    className="mt-4 bg-primary text-white px-6 py-2 rounded-full hover:bg-secondary transition disabled:bg-gray-400"
                    onClick={handleCheckout}
                    disabled={loading}
                >
                    {loading ? 'Processing...' : 'Place Order'}
                </button>
                <button
                    className="ml-4 text-gray-600 hover:text-gray-800"
                    onClick={clearCart}
                    disabled={loading}
                >
                    Clear Cart
                </button>
            </div>
        </div>
    );
};

export default Cart;
