import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, File, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'framer-motion';

const FileUpload = ({ onUpload, isScanning }) => {
    const onDrop = useCallback(acceptedFiles => {
        if (acceptedFiles?.length > 0) {
            onUpload(acceptedFiles[0]);
        }
    }, [onUpload]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        multiple: false
    });

    return (
        <div className="w-full max-w-xl mx-auto mt-12 mb-8">
            <motion.div
                layout
                {...getRootProps()}
                className={cn(
                    "relative border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-300 ease-in-out bg-white",
                    isDragActive ? "border-blue-600 bg-blue-50 scale-105 shadow-xl" : "border-slate-300 hover:border-blue-400 hover:bg-slate-50 hover:shadow-lg",
                    isScanning && "opacity-50 pointer-events-none"
                )}
            >
                <input {...getInputProps()} />

                <div className="flex flex-col items-center gap-4">
                    {isScanning ? (
                        <div className="flex flex-col items-center animate-fade-in">
                            <Loader2 className="w-16 h-16 text-blue-600 animate-spin" />
                            <p className="text-blue-900 font-semibold mt-4">Scanning file...</p>
                        </div>
                    ) : (
                        <>
                            <div className={cn(
                                "p-4 rounded-full bg-blue-100 transition-colors duration-300",
                                isDragActive && "bg-blue-200"
                            )}>
                                <UploadCloud className="w-8 h-8 text-blue-700" />
                            </div>
                            <div>
                                <p className="text-lg font-semibold text-slate-800">
                                    {isDragActive ? "Drop the file here" : "Drag & drop generic malware"}
                                </p>
                                <p className="text-sm text-slate-500 mt-1">
                                    or click to select a file to scan
                                </p>
                            </div>
                        </>
                    )}
                </div>
            </motion.div>
        </div>
    );
};

export default FileUpload;
