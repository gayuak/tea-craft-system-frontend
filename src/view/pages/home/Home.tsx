import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { LogOut, Leaf, Factory, Package, ClipboardCheck } from "lucide-react";

// A reusable component for our dashboard cards for cleaner code
const DashboardCard = ({ icon, title, value, description }) => (
    <div className="bg-green-50/50 hover:bg-white/80 p-4 rounded-lg shadow-sm transition-all duration-300 cursor-pointer border border-green-200/50">
        <div className="flex items-center space-x-4">
            <div className="bg-green-100 p-3 rounded-full">
                {icon}
            </div>
            <div>
                <p className="text-sm font-medium text-gray-500">{title}</p>
                <p className="text-2xl font-bold text-gray-800">{value}</p>
                <p className="text-xs text-gray-400">{description}</p>
            </div>
        </div>
    </div>
);


export function Home() {
    const navigate = useNavigate();
    const [username, setUsername] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        // Simulate a small delay to see the loading spinner
        setTimeout(() => {
            const storedUsername = localStorage.getItem("username");
            if (!storedUsername) {
                navigate("/login");
            } else {
                setUsername(storedUsername);
                setIsLoading(false);
            }
        }, 500);
    }, [navigate]);

    const handleLogout = () => {
        localStorage.clear();
        navigate("/login");
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-100">
                <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-green-600"></div>
            </div>
        );
    }

    return (
        <div
            className="min-h-screen p-4 sm:p-6 lg:p-8 bg-cover bg-center"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1556786644-64c243a79d99?q=80&w=2070')" }} // A beautiful tea plantation background
        >
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white/80 backdrop-blur-sm shadow-2xl rounded-xl p-6 max-w-4xl mx-auto"
            >
                {/* Header Section */}
                <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 pb-4 border-b border-green-200/80">
                    <div className="flex items-center gap-3">
                        <Leaf className="text-green-700" size={32} />
                        <h1 className="text-2xl font-bold text-green-800">
                            Welcome, <span className="text-green-600">{username}!</span>
                        </h1>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="mt-4 sm:mt-0 flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg transition-transform duration-200 hover:scale-105"
                    >
                        <LogOut size={18} />
                        <span>Logout</span>
                    </button>
                </header>

                {/* Dashboard Grid */}
                <main>
                    <h2 className="text-xl font-semibold text-gray-700 mb-4">Factory Overview</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <DashboardCard
                            icon={<Factory size={24} className="text-green-800"/>}
                            title="Today's Production"
                            value="8,450 kg"
                            description="Up 5% from yesterday"
                        />
                        <DashboardCard
                            icon={<Package size={24} className="text-blue-800"/>}
                            title="Inventory Status"
                            value="92% Full"
                            description="3,200 units ready for shipping"
                        />
                        <DashboardCard
                            icon={<ClipboardCheck size={24} className="text-yellow-800"/>}
                            title="Quality Control"
                            value="99.8% Pass"
                            description="2 active alerts"
                        />
                    </div>
                </main>
            </motion.div>
        </div>
    );
}