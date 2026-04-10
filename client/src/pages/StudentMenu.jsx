import React, { useState, useEffect, useContext } from 'react';
import axios from '../api/axios';
import AuthContext from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const StudentMenu = () => {
    const [menuItems, setMenuItems] = useState([]);
    const [cart, setCart] = useState([]);
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    // ✅ Fetch Menu
    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        const fetchMenu = async () => {
            try {
                const { data } = await axios.get('/menu');
                console.log("Menu Data:", data);
                setMenuItems(data || []);
            } catch (error) {
                console.error("Menu fetch error:", error.response?.data || error.message);
            }
        };

        fetchMenu();
    }, [user, navigate]);

    // ✅ Add to Cart
    const addToCart = (item) => {
        const existItem = cart.find((x) => x._id === item._id);

        if (existItem) {
            setCart(
                cart.map((x) =>
                    x._id === item._id ? { ...x, qty: x.qty + 1 } : x
                )
            );
        } else {
            setCart([...cart, { ...item, qty: 1 }]);
        }
    };

    // ✅ Place Order (Backend-safe version)
    const placeOrder = async () => {
        if (cart.length === 0) {
            alert("Cart is empty");
            return;
        }

        try {
            const itemsPrice = cart.reduce(
                (acc, item) => acc + item.qty * item.price,
                0
            );

            const orderPayload = {
                orderItems: cart.map((item) => ({
                    product: item._id || item.id,  // flexible key
                    name: item.name,
                    price: item.price,
                    qty: item.qty,
                })),
                itemsPrice,
            };

            console.log("Sending Order:", orderPayload);

            const { data } = await axios.post('/orders', orderPayload);

            alert(`Order Placed! Token: ${data?.token || "Created"}`);
            setCart([]);
            navigate('/my-orders');

        } catch (error) {
            console.error("Order error:", error.response?.data || error.message);
            alert("Order Failed - Check Console");
        }
    };

    return (
        <div
            className="min-h-screen bg-cover bg-center relative text-white"
            style={{ backgroundImage: "url('/menu-bg.jpg')" }}
        >
            <div className="absolute inset-0 bg-black/70"></div>

            <div className="relative px-10 py-12">

                {/* HEADER */}
                <div className="flex justify-between items-center mb-12">
                    <h1 className="text-3xl font-semibold">
                        Canteen Menu
                    </h1>

                    <div className="flex gap-4">
                        <button
                            onClick={() => navigate('/my-orders')}
                            className="px-5 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition"
                        >
                            My Orders
                        </button>

                        <button
                            onClick={logout}
                            className="px-5 py-2 rounded-lg bg-red-500 hover:bg-red-600 transition"
                        >
                            Logout
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

                    {/* MENU SECTION */}
                    <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8">
                        {menuItems.length === 0 ? (
                            <p className="text-gray-400">No items available</p>
                        ) : (
                            menuItems.map((item) => (
                                <div
                                    key={item._id}
                                    className="bg-white/5 backdrop-blur-lg border border-white/10 
                                               rounded-2xl overflow-hidden shadow-xl"
                                >
                                                   <img
  src={`/items/${item.name
    .toLowerCase()
    .replace(/\s+/g, '-')}.jpg`}
  onError={(e) => {
    e.target.src = '/items/default.jpg';
  }}
  alt={item.name}
  className="h-40 w-full object-cover"
/>



                                    <div className="p-6">
                                        <h3 className="text-xl font-semibold">
                                            {item.name}
                                        </h3>
                                        <p className="text-gray-300 mt-2">
                                            ₹{item.price}
                                        </p>

                                        <button
                                            onClick={() => addToCart(item)}
                                            className="mt-6 w-full py-3 rounded-xl 
                                                       bg-amber-500 text-black 
                                                       font-semibold hover:bg-amber-400 transition"
                                        >
                                            Add to Cart
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* CART SECTION */}
                    <div className="bg-white/5 backdrop-blur-lg border border-white/10 
                                    p-8 rounded-2xl h-fit shadow-xl">

                        <h2 className="text-2xl font-semibold mb-6">
                            Your Cart
                        </h2>

                        {cart.length === 0 ? (
                            <p className="text-gray-400">Cart is empty</p>
                        ) : (
                            <>
                                {cart.map((item) => (
                                    <div
                                        key={item._id}
                                        className="flex justify-between py-3 border-b border-white/10"
                                    >
                                        <span>
                                            {item.name} x {item.qty}
                                        </span>
                                        <span>
                                            ₹{item.price * item.qty}
                                        </span>
                                    </div>
                                ))}

                                <div className="mt-6 flex justify-between font-semibold">
                                    <span>Total:</span>
                                    <span>
                                        ₹{cart.reduce(
                                            (acc, item) =>
                                                acc + item.qty * item.price,
                                            0
                                        )}
                                    </span>
                                </div>

                                <button
                                    onClick={placeOrder}
                                    className="w-full mt-6 py-3 rounded-xl 
                                               bg-amber-500 text-black 
                                               font-semibold hover:bg-amber-400 transition"
                                >
                                    Place Order
                                </button>
                            </>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
};

export default StudentMenu;
