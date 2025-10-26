
import React from 'react';

const Spinner: React.FC = () => {
    const messages = [
        "Consulting ancient maps...",
        "Asking local guides for the best spots...",
        "Packing virtual bags...",
        "Crafting your unique adventure...",
        "Discovering hidden trails...",
        "Booking your imaginary flights..."
    ];
    const [message, setMessage] = React.useState(messages[0]);

    React.useEffect(() => {
        const interval = setInterval(() => {
            setMessage(messages[Math.floor(Math.random() * messages.length)]);
        }, 2000);
        return () => clearInterval(interval);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);


    return (
        <div className="fixed inset-0 bg-stone-900/50 flex flex-col items-center justify-center z-50 backdrop-blur-sm">
            <div className="w-24 h-24 border-8 border-t-emerald-500 border-stone-200 rounded-full animate-spin"></div>
            <p className="mt-6 text-white text-xl font-semibold">{message}</p>
        </div>
    );
};

export default Spinner;
