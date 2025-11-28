import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';

const AdminMenuForm = () => {
    const { id } = useParams(); // if id exists, it's edit mode
    const navigate = useNavigate();
    const isEdit = Boolean(id);

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        image: null,
        categoryId: ''
    });
    const [categories, setCategories] = useState([]);
    const [error, setError] = useState(null);

    // Load categories for select
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await api.get('/categories');
                setCategories(res.data);
            } catch (err) {
                console.error('Failed to load categories');
            }
        };
        fetchCategories();
    }, []);

    // If editing, load existing item
    useEffect(() => {
        if (isEdit) {
            const fetchItem = async () => {
                try {
                    const res = await api.get(`/menu/${id}`);
                    const { name, description, price, categoryId } = res.data;
                    setFormData({ name, description, price, image: null, categoryId });
                } catch (err) {
                    setError('Failed to load menu item');
                }
            };
            fetchItem();
        }
    }, [isEdit, id]);

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (name === 'image') {
            setFormData((prev) => ({ ...prev, image: files[0] }));
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        const payload = new FormData();
        payload.append('name', formData.name);
        payload.append('description', formData.description);
        payload.append('price', formData.price);
        payload.append('categoryId', formData.categoryId);
        if (formData.image) payload.append('image', formData.image);

        try {
            if (isEdit) {
                await api.put(`/menu/${id}`, payload, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            } else {
                await api.post('/menu', payload, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            }
            navigate('/admin/menu');
        } catch (err) {
            setError(err.response?.data?.message || 'Submission failed');
        }
    };

    return (
        <div className="max-w-xl mx-auto p-6 bg-white rounded-xl shadow-md mt-8">
            <h2 className="text-2xl font-bold mb-4 text-center">
                {isEdit ? 'Edit Menu Item' : 'Add New Menu Item'}
            </h2>
            {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block font-medium mb-1">Name</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                        required
                    />
                </div>
                <div>
                    <label className="block font-medium mb-1">Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                        rows={3}
                        required
                    />
                </div>
                <div>
                    <label className="block font-medium mb-1">Price</label>
                    <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                        step="0.01"
                        required
                    />
                </div>
                <div>
                    <label className="block font-medium mb-1">Category</label>
                    <select
                        name="categoryId"
                        value={formData.categoryId}
                        onChange={handleChange}
                        className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                        required
                    >
                        <option value="">Select category</option>
                        {categories.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                                {cat.name}
                            </option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="block font-medium mb-1">Image (optional)</label>
                    <input type="file" name="image" accept="image/*" onChange={handleChange} />
                </div>
                <div className="flex justify-center">
                    <button
                        type="submit"
                        className="bg-primary text-white px-6 py-2 rounded-full hover:bg-secondary transition"
                    >
                        {isEdit ? 'Update' : 'Create'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AdminMenuForm;
