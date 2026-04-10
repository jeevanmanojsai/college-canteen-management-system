import React, { useState, useContext } from 'react';
import AuthContext from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const data = await login(email, password);
            if (data.isAdmin) {
                navigate('/admin');
            } else {
                navigate('/menu');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
        }
    };

    return (
        <div
            className="min-h-screen flex items-center justify-center bg-cover bg-center relative"
            style={{ backgroundImage: "url('/food-bg.jpg')" }}
        >
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/50"></div>

            {/* Glass Card */}
            <div className="relative w-full max-w-md p-10 rounded-2xl 
                            bg-white/10 backdrop-blur-xl 
                            border border-white/20 
                            shadow-2xl text-white">

                <h2 className="text-3xl font-semibold text-center mb-6 tracking-wide">
                    Login
                </h2>

                {error && (
                    <div className="mb-4 p-3 text-sm text-red-300 bg-red-900/40 border border-red-500 rounded-lg text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">

                    <div>
                        <label className="block text-sm mb-2 text-gray-200">
                            Email
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl 
                                       bg-white/20 border border-white/30 
                                       placeholder-gray-300 
                                       focus:outline-none focus:ring-2 
                                       focus:ring-amber-400"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm mb-2 text-gray-200">
                            Password
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl 
                                       bg-white/20 border border-white/30 
                                       placeholder-gray-300 
                                       focus:outline-none focus:ring-2 
                                       focus:ring-amber-400"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3 rounded-xl 
                                   bg-amber-500 text-black 
                                   font-semibold 
                                   hover:bg-amber-400 
                                   transition duration-300 shadow-lg"
                    >
                        Sign In
                    </button>

                    <div className="text-center mt-4">
                        <Link
                            to="/register"
                            className="text-sm text-gray-200 hover:text-white"
                        >
                            Don’t have an account? Register
                        </Link>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default Login;
