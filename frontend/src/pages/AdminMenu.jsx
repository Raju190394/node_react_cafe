import React, { useEffect, useState } from 'react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import { Link } from 'react-router-dom';
import { Trash2, Edit } from 'lucide-react';

const AdminMenu = () => {
    const [menuItems, setMenuItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchMenu = async () => {
        try {
            const res = await api.get('/menu');
            setMenuItems(res.data);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load menu');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMenu();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this menu item?')) return;
        try {
            await api.delete(`/menu/${id}`);
            setMenuItems((prev) => prev.filter((i) => i.id !== id));
        } catch (err) {
            alert(err.response?.data?.message || 'Delete failed');
        }
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <h2 className="text-3xl font-bold text-center text-text mb-6">Menu Management</h2>
            <Link to="/admin/menu/create" className="bg-primary text-white px-4 py-2 rounded-full hover:bg-secondary inline-block mb-4">
                Add New Item
            </Link>
            {loading && <p className="text-center">Loading...</p>}
            {error && <p className="text-center text-red-500">{error}</p>}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {menuItems.map((item) => (
                    <div key={item.id} className="relative bg-white p-4 rounded-xl shadow-md">
                        <ProductCard item={item} />
                        <div className="absolute top-2 right-2 flex space-x-2">
                            <Link to={`/admin/menu/edit/${item.id}`} className="p-1 bg-gray-200 rounded hover:bg-gray-300">
                                <Edit size={16} />
                            </Link>
                            <button onClick={() => handleDelete(item.id)} className="p-1 bg-red-200 rounded hover:bg-red-300">
                                <Trash2 size={16} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AdminMenu;
