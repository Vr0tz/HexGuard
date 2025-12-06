import React from 'react';
import { ShieldCheck } from 'lucide-react';

const Header = () => {
    return (
        <header className="w-full py-6 px-4 flex justify-center items-center bg-white shadow-sm border-b border-blue-100">
            <div className="flex items-center gap-2">
                <ShieldCheck className="w-8 h-8 text-blue-800" />
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-900 to-blue-600 bg-clip-text text-transparent">
                    HexGuard
                </h1>
            </div>
        </header>
    );
};

export default Header;
