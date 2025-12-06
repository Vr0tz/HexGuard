import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="w-full py-4 bg-blue-900 text-white text-center fixed bottom-0 left-0 z-50">
            <div className="flex items-center justify-center gap-2 text-sm font-medium">
                Made with <Heart className="w-4 h-4 text-red-500 fill-current animate-pulse-slow" /> by vr0tz
            </div>
        </footer>
    );
};

export default Footer;
