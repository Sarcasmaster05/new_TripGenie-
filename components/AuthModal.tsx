
import React, { useState } from 'react';
import { User, Trip } from '../types';

interface AuthModalProps {
    onAuthSuccess: (user: User, trips: Trip[]) => void;
    onBack: () => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ onAuthSuccess, onBack }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        try {
            if (isLogin) {
                // Login logic
                const users = JSON.parse(localStorage.getItem('tripgenie_users') || '{}');
                if (users[email] && users[email] === password) {
                    const user = { email };
                    const trips = JSON.parse(localStorage.getItem(`tripgenie_trips_${email}`) || '[]');
                    localStorage.setItem('tripgenie_user', JSON.stringify(user));
                    onAuthSuccess(user, trips);
                } else {
                    setError('Invalid email or password.');
                }
            } else {
                // Sign-up logic
                const users = JSON.parse(localStorage.getItem('tripgenie_users') || '{}');
                if (users[email]) {
                    setError('User with this email already exists.');
                } else {
                    users[email] = password;
                    localStorage.setItem('tripgenie_users', JSON.stringify(users));
                    const user = { email };
                    localStorage.setItem('tripgenie_user', JSON.stringify(user));
                    onAuthSuccess(user, []);
                }
            }
        } catch (err) {
            setError('An unexpected error occurred.');
            console.error(err);
        }
    };


    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
             <div className="bg-white rounded-lg shadow-xl w-full max-w-md relative p-8">
                <button onClick={onBack} className="absolute top-4 right-4 text-stone-500 hover:text-stone-800 text-2xl">&times;</button>
                <h2 className="text-2xl font-bold text-center text-emerald-800 mb-4">{isLogin ? 'Welcome Back!' : 'Create Your Account'}</h2>
                <p className="text-center text-stone-600 mb-6">{isLogin ? 'Login to access your saved trips.' : 'Sign up to start planning and saving.'}</p>
                
                {error && <p className="bg-red-100 text-red-700 p-3 rounded-md mb-4 text-sm">{error}</p>}
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-stone-700" htmlFor="email">Email</label>
                        <input className="mt-1 block w-full px-3 py-2 bg-white border border-stone-300 rounded-md text-sm shadow-sm placeholder-stone-400 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-stone-700" htmlFor="password">Password</label>
                        <input className="mt-1 block w-full px-3 py-2 bg-white border border-stone-300 rounded-md text-sm shadow-sm placeholder-stone-400 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    </div>
                     <button type="submit" className="w-full bg-emerald-700 text-white py-2 px-4 rounded-md hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-colors">
                        {isLogin ? 'Login' : 'Sign Up'}
                    </button>
                </form>

                 <p className="text-center text-sm text-stone-500 mt-6">
                    {isLogin ? "Don't have an account?" : "Already have an account?"}
                    <button onClick={() => {setIsLogin(!isLogin); setError('')}} className="font-medium text-emerald-600 hover:text-emerald-500 ml-1">
                        {isLogin ? 'Sign up' : 'Login'}
                    </button>
                </p>
            </div>
        </div>
    );
};

export default AuthModal;
