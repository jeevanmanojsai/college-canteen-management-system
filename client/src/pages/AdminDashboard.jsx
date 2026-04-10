import React, { useState, useEffect, useContext } from 'react';
import axios from '../api/axios';
import AuthContext from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
    const [orders, setOrders] = useState([]);
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user || !user.isAdmin) {
            navigate('/login');
            return;
        }
        fetchOrders();
    }, [user, navigate]);

    const fetchOrders = async () => {
        try {
            const { data } = await axios.get('/orders');
            setOrders(data);
        } catch (error) {
            console.error(error);
        }
    };

    const updateStatus = async (id, status) => {
        try {
            await axios.put(`/orders/${id}/status`, { status });
            fetchOrders();
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div
            className="min-h-screen bg-cover bg-center relative text-white"
            style={{ backgroundImage: "url('/menu-bg.jpg')" }}
        >
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/80"></div>

            <div className="relative px-10 py-12">

                {/* Header */}
                <div className="flex justify-between items-center mb-10">
                    <h1 className="text-3xl font-semibold tracking-wide">
                        Admin Kitchen Dashboard
                    </h1>

                    <button
                        onClick={logout}
                        className="px-5 py-2 rounded-lg bg-red-500 hover:bg-red-600 transition"
                    >
                        Logout
                    </button>
                </div>

                {/* Columns */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    {/* PENDING */}
                    <div className="bg-white/5 backdrop-blur-lg border border-white/10 
                                    rounded-2xl p-6 shadow-xl">
                        <h2 className="text-xl font-semibold mb-6 text-yellow-400">
                            Pending
                        </h2>

                        {orders.filter(o => o.status === 'Pending').map(order => (
                            <div key={order._id} className="mb-4 p-4 bg-black/40 rounded-xl">
                                <p className="font-semibold text-lg">
                                    Token: <span className="text-amber-400">{order.token}</span>
                                </p>

                                <p className="text-gray-300 text-sm mt-1">
                                    {order.orderItems.map(i => i.name).join(', ')}
                                </p>

                                <button
                                    onClick={() => updateStatus(order._id, 'Ready')}
                                    className="mt-3 px-4 py-2 bg-blue-500 hover:bg-blue-600 
                                               rounded-lg text-sm font-semibold transition"
                                >
                                    Mark Ready
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* READY */}
                    <div className="bg-white/5 backdrop-blur-lg border border-white/10 
                                    rounded-2xl p-6 shadow-xl">
                        <h2 className="text-xl font-semibold mb-6 text-green-400">
                            Ready to Collect
                        </h2>

                        {orders.filter(o => o.status === 'Ready').map(order => (
                            <div key={order._id} className="mb-4 p-4 bg-black/40 rounded-xl">
                                <p className="font-semibold text-lg">
                                    Token: <span className="text-green-400">{order.token}</span>
                                </p>

                                <p className="text-gray-300 text-sm mt-1">
                                    {order.orderItems.map(i => i.name).join(', ')}
                                </p>

                                <button
                                    onClick={() => updateStatus(order._id, 'Completed')}
                                    className="mt-3 px-4 py-2 bg-green-500 hover:bg-green-600 
                                               rounded-lg text-sm font-semibold transition"
                                >
                                    Mark Completed
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* COMPLETED */}
                    <div className="bg-white/5 backdrop-blur-lg border border-white/10 
                                    rounded-2xl p-6 shadow-xl">
                        <h2 className="text-xl font-semibold mb-6 text-gray-400">
                            Completed
                        </h2>

                        {orders.filter(o => o.status === 'Completed').map(order => (
                            <div key={order._id} className="mb-4 p-4 bg-black/40 rounded-xl opacity-60">
                                <p className="font-semibold text-lg">
                                    Token: {order.token}
                                </p>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
