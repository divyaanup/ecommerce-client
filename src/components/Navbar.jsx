import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    return (
        <nav className="bg-white shadow">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="text-xl font-bold text-indigo-600">
                            LaraShop
                        </Link>
                    </div>
                    <div className="flex items-center space-x-4">
                        <Link to="/" className="text-gray-700 hover:text-indigo-600 px-3 py-2">
                            Products
                        </Link>
                        <Link to="/cart" className="text-gray-700 hover:text-indigo-600 px-3 py-2">
                            Cart
                        </Link>
                        {user ? (
                            <div className="flex items-center space-x-4 ml-4 pl-4 border-l">
                                <span className="text-sm font-medium text-gray-500">Hi, {user.name}</span>
                                <button
                                    onClick={handleLogout}
                                    className="text-sm font-semibold text-gray-700 hover:text-red-600"
                                >
                                    Log out
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-4 ml-4 pl-4 border-l">
                                <Link to="/login" className="text-sm font-semibold text-gray-700 hover:text-indigo-600">
                                    Login
                                </Link>
                                <Link
                                    to="/register"
                                    className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500"
                                >
                                    Sign up
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
