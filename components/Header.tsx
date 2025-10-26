
import React from 'react';
import { User } from '../types';
import Logo from './Logo';

interface HeaderProps {
    currentUser: User | null;
    onLogin: () => void;
    onLogout: () => void;
    onDashboard: () => void;
    onHome: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentUser, onLogin, onLogout, onDashboard, onHome }) => {
    return (
        <header className="bg-white/80 backdrop-blur-lg shadow-md sticky top-0 z-50">
            <nav className="container mx-auto px-6 py-3 flex justify-between items-center">
                <div 
                    className="flex items-center cursor-pointer"
                    onClick={onHome}
                >
                    <Logo />
                    <span className="ml-3 text-2xl font-bold text-emerald-800">TripGenie</span>
                </div>
                <div className="flex items-center space-x-4">
                    {currentUser ? (
                        <>
                            <span className="hidden sm:inline text-stone-600">Welcome, {currentUser.email.split('@')[0]}</span>
                            <button
                                onClick={onDashboard}
                                className="px-4 py-2 text-stone-700 bg-stone-100 hover:bg-stone-200 rounded-lg transition-colors"
                            >
                                My Trips
                            </button>
                            <button
                                onClick={onLogout}
                                className="px-4 py-2 text-white bg-amber-600 hover:bg-amber-700 rounded-lg transition-colors"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <button
                            onClick={onLogin}
                            className="px-4 py-2 text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors"
                        >
                            Login / Sign Up
                        </button>
                    )}
                </div>
            </nav>
        </header>
    );
};

export default Header;
