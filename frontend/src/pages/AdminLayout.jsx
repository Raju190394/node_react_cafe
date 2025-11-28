import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, Outlet, Navigate } from 'react-router-dom';

const AdminLayout = () => {
    const { user } = useContext(AuthContext);

    if (!user || user.role !== 'admin') {
        return <Navigate to="/" replace />;
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h2 className="text-3xl font-bold text-center text-text mb-6">Admin Dashboard</h2>
            <nav className="flex justify-center space-x-6 mb-8">
                <Link to="menu" className="text-primary hover:underline">Menu Management</Link>
                <Link to="categories" className="text-primary hover:underline">Categories</Link>
                <Link to="orders" className="text-primary hover:underline">Orders</Link>
                <Link to="users" className="text-primary hover:underline">User Management</Link>
            </nav>
            <Outlet />
        </div>
    );
};

export default AdminLayout;
