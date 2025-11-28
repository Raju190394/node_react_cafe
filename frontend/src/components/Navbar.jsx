import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { ShoppingCart, User, LogOut, Coffee } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const { cartItems } = useContext(CartContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                <Link to="/" className="flex items-center space-x-2 text-2xl font-bold text-primary">
                    <Coffee size={32} />
                    <span>Café Online</span>
                </Link>

                <div className="flex items-center space-x-6">
                    <Link to="/menu" className="text-gray-700 hover:text-primary font-medium transition">Menu</Link>

                    {user ? (
                        <>
                            {user.role === 'admin' && (
                                <Link to="/admin" className="text-gray-700 hover:text-primary font-medium transition">Dashboard</Link>
                            )}
                            {user.role === 'customer' && (
                                <Link to="/orders" className="text-gray-700 hover:text-primary font-medium transition">My Orders</Link>
                            )}
                            <div className="flex items-center space-x-4">
                                <span className="text-sm font-semibold text-secondary">Hi, {user.name}</span>
                                <button onClick={handleLogout} className="text-gray-600 hover:text-red-500 transition">
                                    <LogOut size={20} />
                                </button>
                            </div>
                        </>
                    ) : (
                        <div className="flex space-x-4">
                            <Link to="/login" className="text-gray-700 hover:text-primary font-medium transition">Login</Link>
                            <Link to="/register" className="bg-primary text-white px-4 py-2 rounded-full hover:bg-secondary transition">Sign Up</Link>
                        </div>
                    )}

                    {(!user || user.role === 'customer') && (
                        <Link to="/cart" className="relative text-gray-700 hover:text-primary transition">
                            <ShoppingCart size={24} />
                            {cartCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                                    {cartCount}
                                </span>
                            )}
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
