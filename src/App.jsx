import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import FileUpload from './components/FileUpload';
import HashLookup from './components/HashLookup';
import ScanResults from './components/ScanResults';
import { ShieldAlert, ShieldCheck } from 'lucide-react';

const API_URL = 'http://localhost:3000';

function App() {
    const [results, setResults] = useState(null);
    const [isScanning, setIsScanning] = useState(false);
    const [error, setError] = useState(null);

    const pollAnalysis = async (analysisId) => {
        const pollInterval = setInterval(async () => {
            try {
                const response = await fetch(`${API_URL}/analyses/${analysisId}`);

                if (!response.ok) {
                    throw new Error('Failed to fetch analysis status');
                }

                const data = await response.json();
                const status = data.data.attributes.status;

                console.log('Polling status:', status);

                if (status === 'completed') {
                    clearInterval(pollInterval);
                    setResults(data);
                    setIsScanning(false);
                } else if (status === 'queued' || status === 'in_progress') {
                    // continue polling
                } else {
                    clearInterval(pollInterval);
                    setError(`Scan finished with status: ${status}`);
                    setIsScanning(false);
                }
            } catch (err) {
                clearInterval(pollInterval);
                setError('Failed to get analysis results.');
                setIsScanning(false);
            }
        }, 4000); // Poll every 4 seconds
    };

    const handleUpload = async (file) => {
        setIsScanning(true);
        setResults(null);
        setError(null);

        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await fetch(`${API_URL}/scan`, {
                method: 'POST',
                body: formData
            });

            let data;
            try {
                data = await response.json();
            } catch (parseErr) {
                throw new Error('Backend returned invalid response. Check if the backend is running.');
            }

            if (!response.ok) {
                throw new Error(data.error || `Server error: ${response.status}`);
            }

            // Check if we got an immediate result (existing file) or an analysis ID (new upload)
            if (data.analysis_id) {
                // It's a new upload, we need to poll
                pollAnalysis(data.analysis_id);
            } else if (data.data) {
                // It's an existing report
                setResults(data);
                setIsScanning(false);
            } else {
                throw new Error('Unexpected response format');
            }

        } catch (err) {
            console.error(err);
            setError(err.message || 'Failed to check file. Ensure the backend is running and API key is set.');
            setIsScanning(false);
        }
    };

    const handleHashSubmit = async (hash) => {
        setIsScanning(true);
        setResults(null);
        setError(null);

        try {
            const response = await fetch(`${API_URL}/lookup-hash`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ hash })
            });

            let data;
            try {
                data = await response.json();
            } catch (parseErr) {
                throw new Error('Backend returned invalid response. Check if the backend is running.');
            }

            if (!response.ok) {
                throw new Error(data.error || `Server error: ${response.status}`);
            }

            // Hash lookup returns file data directly
            if (data.data) {
                setResults(data);
                setIsScanning(false);
            } else {
                throw new Error('Unexpected response format');
            }

        } catch (err) {
            console.error(err);
            setError(err.message || 'Failed to lookup hash. Ensure the backend is running and API key is set.');
            setIsScanning(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 relative flex flex-col">
            <Header />

            <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col items-center">
                <div className="w-full text-center mt-8 mb-12">
                    <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800 tracking-tight">
                        Scan files for <span className="text-blue-600">malware</span>
                    </h2>
                    <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
                        HexGuard uses VirusTotal's multi-engine scanner to detect malicious files.
                        Upload a file to check its reputation instantly.
                    </p>
                </div>

                <FileUpload onUpload={handleUpload} isScanning={isScanning} />

                <HashLookup onHashSubmit={handleHashSubmit} isScanning={isScanning} />

                {error && (
                    <div className="mt-8 p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 flex items-center gap-2 animate-fade-in">
                        <ShieldAlert className="w-5 h-5" />
                        <span>{error}</span>
                    </div>
                )}

                {results && <ScanResults results={results} />}
            </main>

            <Footer />
        </div>
    );
}

export default App;
