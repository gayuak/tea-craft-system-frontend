
import icon from '../../../assets/icons/logoIcon.png';
import {useEffect, useState} from "react";
import { useNavigate } from "react-router-dom";


export function Navbar() {
    const navigate = useNavigate();
    const [username,setUserName]=useState<string|null>(null);
    const [role,setRole]=useState<string|null>(null);
    useEffect(() => {
        const storedUserName = localStorage.getItem("username");
        setUserName(storedUserName);
        const storedRole = localStorage.getItem("role");
        setRole(storedRole);
    }, []);
    return (

        <>
            <section className='sticky top-0 z-50  '>
                <div>
                    <nav className="flex justify-between bg-white text-black shadow px-[30px] py-[10px]">
                        <div className='flex justify-start items-center text-xl'>
                            <img className="h-[3.8rem] w-[3.8rem] ml-2 mr-2  rounded-full" src={icon} alt="" />
                            <p className="name text-[1.8rem] font-serif">CEYLON ESSENCE</p>
                        </div>

                        <div className='menu'>
                            <ul className='flex items-center gap-x-8 gap-y-2 p-2 text-lg font-sans'>

                                {role !== 'CUSTOMER' && (
                                    <>
                                        <li>
                                            <a href="/home" className="hover:text-teal-700 transition duration-300">Home</a>
                                        </li>
                                        <li>
                                            <a href="/about" className="hover:text-teal-700 transition duration-300">About</a>
                                        </li>
                                        <li>
                                            <a href="/service" className="hover:text-teal-700 transition duration-300">Services</a>
                                        </li>
                                        <li>
                                            <a href="/contact" className="hover:text-teal-700 transition duration-300">Contact</a>
                                        </li>
                                    </>
                                ) && role !== 'ADMIN' && (
                                    <>
                                        <li>
                                            <a href="/home" className="hover:text-teal-700 transition duration-300">Home</a>
                                        </li>
                                        <li>
                                            <a href="/about" className="hover:text-teal-700 transition duration-300">About</a>
                                        </li>
                                        <li>
                                            <a href="/service" className="hover:text-teal-700 transition duration-300">Services</a>
                                        </li>
                                        <li>
                                            <a href="/contact" className="hover:text-teal-700 transition duration-300">Contact</a>
                                        </li>
                                    </>
                                )}


                                {role === 'CUSTOMER' && (
                                    <>
                                        <li>
                                            <a href="/home" className="hover:text-teal-700 transition duration-300">Home</a>
                                        </li>
                                        <li>
                                            <a href="/service" className="hover:text-teal-700 transition duration-300">Services</a>
                                        </li>
                                        <li>
                                            <a href="/contact" className="hover:text-teal-700 transition duration-300">Contact</a>
                                        </li>
                                        <li>
                                            <a href="/product" className="hover:text-teal-700 transition duration-300">Products</a>
                                        </li>
                                        <li>
                                            <a href="/orders" className="hover:text-teal-700 transition duration-300">Orders</a>
                                        </li>
                                    </>
                                )}


                                {role === 'ADMIN' && (
                                    <>
                                        <li>
                                            <a href="/admin-dashboard" className="hover:text-teal-700 transition duration-300">Dashboard</a>
                                        </li>
                                        <li>
                                            <a href="/admin-employee" className="hover:text-teal-700 transition duration-300">Employees</a>
                                        </li>
                                        <li>
                                            <a href="/admin-customer" className="hover:text-teal-700 transition duration-300">Suppliers</a>
                                        </li>
                                        <li>
                                            <a href="/admin/jobView" className="hover:text-teal-700 transition duration-300">Products</a>
                                        </li>
                                    </>
                                )}

                                <li>
                                    {username ? (
                                        <div className="flex items-center gap-x-3">
                                            <span className="text-gray-700 text-base">Hi!, {username}</span>
                                            <button
                                                className="rounded-full py-1.5 w-25 text-md h-10 bg-teal-500 px-5 text-white transition hover:bg-teal-400 shadow-md"
                                                onClick={
                                                    () => {
                                                        localStorage.removeItem('token');
                                                        localStorage.removeItem('refreshToken');
                                                        localStorage.removeItem('username');
                                                        localStorage.removeItem('role');
                                                        navigate('/login');
                                                    }
                                                }>Logout</button>
                                        </div>
                                    ) : (
                                        <div className="flex items-center gap-x-3">
                                            <span className="text-gray-700 text-base">Welcome Guest!</span>
                                        <button className="bg-cyan-700 w-25 h-10 rounded-full text-white hover:bg-cyan-600 transition duration-300 shadow-md">
                                            <a href="/login" className="block w-full h-full flex items-center justify-center">Sign In</a>
                                        </button>
                                        </div>
                                    )}
                                </li>
                            </ul>
                        </div>
                    </nav>
                </div>
            </section>
        </>
    );
}