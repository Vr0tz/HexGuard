import React, { useState } from 'react';
import { Search, Loader2, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

const HashLookup = ({ onHashSubmit, isScanning }) => {
    const [hash, setHash] = useState('');
    const [hashError, setHashError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setHashError('');

        const trimmedHash = hash.trim().toUpperCase();

        // Validate hash format
        if (!trimmedHash) {
            setHashError('Please enter a hash');
            return;
        }

        // Check if it's a valid hash format (SHA-256, SHA-1, or MD5)
        const sha256Regex = /^[a-f0-9]{64}$/i;
        const sha1Regex = /^[a-f0-9]{40}$/i;
        const md5Regex = /^[a-f0-9]{32}$/i;

        if (!sha256Regex.test(trimmedHash) && !sha1Regex.test(trimmedHash) && !md5Regex.test(trimmedHash)) {
            setHashError('Invalid hash format. Please enter a valid SHA-256, SHA-1, or MD5 hash.');
            return;
        }

        onHashSubmit(trimmedHash);
        setHash('');
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-xl mx-auto mt-8 mb-8"
        >
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                <h3 className="text-lg font-bold text-slate-800 mb-4">Search by Hash</h3>
                <p className="text-sm text-slate-600 mb-4">
                    Enter a file hash (SHA-256, SHA-1, or MD5) to check if it's known to VirusTotal
                </p>

                <form onSubmit={handleSubmit} className="space-y-3">
                    <div className="relative">
                        <input
                            type="text"
                            value={hash}
                            onChange={(e) => {
                                setHash(e.target.value);
                                setHashError('');
                            }}
                            placeholder="Paste file hash here..."
                            disabled={isScanning}
                            className={cn(
                                "w-full px-4 py-3 border rounded-lg font-mono text-sm",
                                "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                                "disabled:opacity-50 disabled:cursor-not-allowed",
                                hashError ? "border-red-300 bg-red-50" : "border-slate-300"
                            )}
                        />
                        {isScanning && (
                            <Loader2 className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-600 animate-spin" />
                        )}
                    </div>

                    {hashError && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex items-center gap-2 text-red-600 text-sm"
                        >
                            <AlertCircle className="w-4 h-4" />
                            {hashError}
                        </motion.div>
                    )}

                    <button
                        type="submit"
                        disabled={isScanning || !hash.trim()}
                        className={cn(
                            "w-full py-2 rounded-lg font-semibold flex items-center justify-center gap-2",
                            "transition-all duration-200",
                            isScanning || !hash.trim()
                                ? "bg-slate-200 text-slate-500 cursor-not-allowed"
                                : "bg-blue-600 text-white hover:bg-blue-700 active:scale-95"
                        )}
                    >
                        <Search className="w-4 h-4" />
                        Search Hash
                    </button>
                </form>

                <div className="mt-4 pt-4 border-t border-slate-200">
                    <p className="text-xs text-slate-500">
                        <span className="font-semibold">Supported formats:</span> SHA-256 (64 chars), SHA-1 (40 chars), MD5 (32 chars)
                    </p>
                </div>
            </div>
        </motion.div>
    );
};

export default HashLookup;
