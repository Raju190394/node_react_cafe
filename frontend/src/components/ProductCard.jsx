import React, { useContext } from 'react';
import { ShoppingCart, Plus, Minus } from 'lucide-react';
import { CartContext } from '../context/CartContext';

const ProductCard = ({ item }) => {
    const { addToCart, cartItems, updateQuantity, removeFromCart } = useContext(CartContext);

    const cartItem = cartItems.find((i) => i.id === item.id);
    const quantity = cartItem ? cartItem.quantity : 0;

    const handleAdd = () => {
        const newItem = {
            id: item.id,
            name: item.name,
            price: parseFloat(item.price),
            imagePath: item.imagePath,
        };
        addToCart(newItem);
    };

    const handleIncrement = () => {
        updateQuantity(item.id, quantity + 1);
    };

    const handleDecrement = () => {
        if (quantity > 1) {
            updateQuantity(item.id, quantity - 1);
        } else {
            removeFromCart(item.id);
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition flex flex-col h-full">
            {item.imagePath && (
                <img
                    src={`http://localhost:5000/${item.imagePath}`}
                    alt={item.name}
                    className="h-48 w-full object-cover"
                />
            )}
            <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-lg font-semibold text-text mb-2">{item.name}</h3>
                <p className="text-gray-600 text-sm flex-grow mb-4 line-clamp-2">{item.description}</p>
                <div className="mt-auto flex items-center justify-between">
                    <span className="text-primary font-bold text-lg">${item.price}</span>

                    {quantity > 0 ? (
                        <div className="flex items-center bg-gray-100 rounded-full px-2 py-1">
                            <button
                                onClick={handleDecrement}
                                className="p-1 text-gray-600 hover:text-red-500 transition"
                            >
                                <Minus size={16} />
                            </button>
                            <span className="mx-3 font-semibold text-text">{quantity}</span>
                            <button
                                onClick={handleIncrement}
                                className="p-1 text-gray-600 hover:text-green-500 transition"
                            >
                                <Plus size={16} />
                            </button>
                        </div>
                    ) : (
                        <button
                            onClick={handleAdd}
                            className="bg-primary text-white px-4 py-2 rounded-full hover:bg-secondary transition flex items-center shadow-sm"
                        >
                            <ShoppingCart size={18} className="mr-2" /> Add
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
