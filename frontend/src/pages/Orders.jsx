import React, { useEffect, useState, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

const Orders = () => {
    const { user } = useContext(AuthContext);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await api.get('/orders');
                setOrders(response.data);
            } catch (err) {
                setError(err.response?.data?.message || 'Failed to load orders');
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    if (loading) return <div className="text-center py-20">Loading orders...</div>;
    if (error) return <div className="text-center py-20 text-red-500">{error}</div>;

    return (
        <div className="container mx-auto px-4 py-8">
            <h2 className="text-3xl font-bold text-center text-text mb-8">My Orders</h2>
            {orders.length === 0 ? (
                <p className="text-center text-gray-600">No orders found.</p>
            ) : (
                <div className="space-y-6">
                    {orders.map((order) => (
                        <div key={order.id} className="bg-white p-4 rounded-xl shadow-md">
                            <div className="flex justify-between items-center mb-2">
                                <span className="font-semibold">Order #{order.id}</span>
                                <span className={`px-2 py-1 rounded ${order.status === 'delivered' ? 'bg-green-200 text-green-800' : order.status === 'ready' ? 'bg-blue-200 text-blue-800' : order.status === 'preparing' ? 'bg-yellow-200 text-yellow-800' : 'bg-gray-200 text-gray-800'}`}>
                                    {order.status}
                                </span>
                            </div>
                            <p className="text-gray-600 mb-2">Total: ${order.totalAmount}</p>
                            <div className="border-t pt-2">
                                <h4 className="font-medium mb-1">Items:</h4>
                                <ul className="list-disc list-inside">
                                    {order.items.map((item) => (
                                        <li key={item.id}>
                                            {item.quantity} x {item.menuItem.name} (${item.price})
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Orders;
