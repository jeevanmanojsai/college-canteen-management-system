import React, { useState, useEffect, useContext } from 'react';
import axios from '../api/axios';
import AuthContext from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const StudentOrders = () => {
    const [orders, setOrders] = useState([]);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }
        fetchOrders();
    }, [user, navigate]);

    const fetchOrders = async () => {
        try {
            const { data } = await axios.get('/orders/myorders');
            setOrders(data);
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

                {/* Back Button */}
                <button
                    onClick={() => navigate('/menu')}
                    className="mb-8 text-amber-400 hover:text-amber-300 transition"
                >
                    ← Back to Menu
                </button>

                <h1 className="text-3xl font-semibold mb-10 tracking-wide">
                    My Orders
                </h1>

                <div className="space-y-6">

                    {orders.length === 0 ? (
                        <p className="text-gray-400">No orders placed yet.</p>
                    ) : (
                        orders.map((order) => (
                            <div
                                key={order._id}
                                className="bg-white/5 backdrop-blur-lg border border-white/10
                                           p-6 rounded-2xl shadow-xl flex justify-between items-center"
                            >
                                {/* Left Section */}
                                <div>
                                    <p className="text-lg font-semibold">
                                        Token:{" "}
                                        <span className="text-amber-400 text-2xl font-bold">
                                            {order.token}
                                        </span>
                                    </p>

                                    <p className="text-gray-300 mt-2">
                                        Items:{" "}
                                        {order.orderItems.map(i => i.name).join(', ')}
                                    </p>

                                    <p className="mt-3 font-semibold">
                                        Total: ₹{order.itemsPrice}
                                    </p>
                                </div>

                                {/* Status Badge */}
                                <div>
                                    <span
                                        className={`px-4 py-2 rounded-full text-sm font-semibold
                                            ${order.status === 'Pending'
                                                ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                                                : order.status === 'Ready'
                                                    ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                                                    : 'bg-gray-500/20 text-gray-400 border border-gray-500/30'
                                            }`}
                                    >
                                        {order.status}
                                    </span>
                                </div>

                            </div>
                        ))
                    )}

                </div>
            </div>
        </div>
    );
};

export default StudentOrders;
