import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, AlertTriangle, XCircle, HelpCircle, Zap, FileText, Shield, Activity } from 'lucide-react';
import { cn } from '../lib/utils';

const StatCard = ({ label, count, color, icon: Icon, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay, duration: 0.5 }}
        className={cn(
            "p-6 rounded-xl bg-white shadow-md border-l-4 flex items-center justify-between",
            color
        )}
    >
        <div>
            <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">{label}</p>
            <p className="text-3xl font-bold text-slate-800 mt-1">{count}</p>
        </div>
        <Icon className="w-8 h-8 opacity-20" />
    </motion.div>
);

const EngineResult = ({ engine, result, delay }) => {
    const getStatusIcon = (detection) => {
        if (!detection) return <CheckCircle className="w-5 h-5 text-green-600" />;
        if (detection.category === 'malicious') return <XCircle className="w-5 h-5 text-red-600" />;
        if (detection.category === 'suspicious') return <AlertTriangle className="w-5 h-5 text-orange-600" />;
        return <HelpCircle className="w-5 h-5 text-gray-600" />;
    };

    const getStatusColor = (detection) => {
        if (!detection) return 'bg-green-50 border-green-200';
        if (detection.category === 'malicious') return 'bg-red-50 border-red-200';
        if (detection.category === 'suspicious') return 'bg-orange-50 border-orange-200';
        return 'bg-gray-50 border-gray-200';
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay }}
            className={cn(
                "p-4 rounded-lg border flex items-start gap-3 mb-3",
                getStatusColor(result)
            )}
        >
            <div className="flex-shrink-0 mt-1">
                {getStatusIcon(result)}
            </div>
            <div className="flex-grow">
                <p className="font-semibold text-slate-800">{engine}</p>
                <p className="text-sm text-slate-600 mt-1">
                    {result ? (
                        <>
                            <span className="font-medium">{result.category.toUpperCase()}</span>
                            {result.result && <> - {result.result}</>}
                        </>
                    ) : (
                        'No threats detected'
                    )}
                </p>
            </div>
        </motion.div>
    );
};

const ScanResults = ({ results }) => {
    const [expandedBehaviors, setExpandedBehaviors] = useState(true);

    if (!results || !results.data) return null;

    const attributes = results.data.attributes;
    const stats = attributes.last_analysis_stats || attributes.stats;
    const lastAnalysisResults = attributes.last_analysis_results || {};
    const meaningfulName = attributes.meaningful_name || '';
    const sandboxBehaviors = attributes.sandbox_verdicts || {};
    const tags = attributes.tags || [];

    // If stats are missing (e.g. queued), handle gracefully
    if (!stats) {
        return (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center p-8 bg-white rounded-xl shadow-sm border border-slate-200 mt-8 max-w-xl mx-auto"
            >
                <div className="flex items-center justify-center gap-2 text-blue-600">
                    <p className="font-medium">Analysis in progress...</p>
                </div>
                <p className="text-sm text-slate-500 mt-2">Please wait a moment while VirusTotal analyzes your file.</p>
            </motion.div>
        );
    }

    const isMalicious = stats.malicious > 0;
    const isSuspicious = stats.suspicious > 0;
    const totalDetections = stats.malicious + stats.suspicious;

    // Get all engine results sorted by detections first
    const engines = Object.entries(lastAnalysisResults).sort((a, b) => {
        const aHasDetection = a[1];
        const bHasDetection = b[1];
        if (aHasDetection && !bHasDetection) return -1;
        if (!aHasDetection && bHasDetection) return 1;
        return 0;
    });

    return (
        <div className="w-full max-w-4xl mx-auto mt-8 px-4 pb-24">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mb-8 text-center"
            >
                <h2 className="text-xl font-bold text-slate-800">Scan Results</h2>
                <p className="text-slate-500 text-sm break-all mt-1">{attributes.type_description || 'Unknown File Type'}</p>
            </motion.div>

            {/* Overall Status Banner */}
            <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                    "p-6 rounded-xl mb-8 border-2",
                    isMalicious
                        ? 'bg-red-50 border-red-300'
                        : isSuspicious
                            ? 'bg-orange-50 border-orange-300'
                            : 'bg-green-50 border-green-300'
                )}
            >
                <div className="flex items-center gap-3 mb-2">
                    {isMalicious ? (
                        <>
                            <XCircle className="w-8 h-8 text-red-600" />
                            <h3 className="text-2xl font-bold text-red-700">⚠️ MALICIOUS FILE DETECTED</h3>
                        </>
                    ) : isSuspicious ? (
                        <>
                            <AlertTriangle className="w-8 h-8 text-orange-600" />
                            <h3 className="text-2xl font-bold text-orange-700">⚠️ SUSPICIOUS FILE</h3>
                        </>
                    ) : (
                        <>
                            <CheckCircle className="w-8 h-8 text-green-600" />
                            <h3 className="text-2xl font-bold text-green-700">✓ FILE IS SAFE</h3>
                        </>
                    )}
                </div>
                <p className={cn(
                    "text-sm font-medium",
                    isMalicious
                        ? 'text-red-600'
                        : isSuspicious
                            ? 'text-orange-600'
                            : 'text-green-600'
                )}>
                    {isMalicious
                        ? `${stats.malicious} antivirus engine(s) detected malware`
                        : isSuspicious
                            ? `${stats.suspicious} antivirus engine(s) flagged this as suspicious`
                            : `All ${stats.undetected} antivirus engines scanned this file and found no threats`}
                </p>
                {meaningfulName && (
                    <p className="text-sm mt-3 text-slate-700">
                        <span className="font-semibold">Detected as:</span> {meaningfulName}
                    </p>
                )}
            </motion.div>

            {/* Statistics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <StatCard
                    label="Malicious"
                    count={stats.malicious}
                    color="border-red-500 text-red-600"
                    icon={XCircle}
                    delay={0.1}
                />
                <StatCard
                    label="Suspicious"
                    count={stats.suspicious}
                    color="border-orange-500 text-orange-600"
                    icon={AlertTriangle}
                    delay={0.2}
                />
                <StatCard
                    label="Clean"
                    count={stats.undetected}
                    color="border-green-500 text-green-600"
                    icon={CheckCircle}
                    delay={0.3}
                />
            </div>

            {/* File Behaviors/What the file tries to do */}
            {(Object.keys(sandboxBehaviors).length > 0 || tags.length > 0 || attributes.tactic || attributes.crowdsourced_yara_results) && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.35 }}
                    className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8"
                >
                    <div className="flex items-center gap-2 mb-4">
                        <Activity className="w-6 h-6 text-blue-600" />
                        <h3 className="text-lg font-bold text-blue-900">Malware Behavior & Techniques</h3>
                    </div>
                    
                    {/* Sandbox Verdicts */}
                    {Object.keys(sandboxBehaviors).length > 0 && (
                        <div className="mb-6">
                            <p className="text-sm font-semibold text-blue-900 mb-3">Sandbox Analysis Results:</p>
                            <div className="space-y-2">
                                {Object.entries(sandboxBehaviors).map(([sandbox, verdict]) => (
                                    <div key={sandbox} className="flex items-center gap-2 text-sm">
                                        <div className={cn(
                                            "w-2 h-2 rounded-full",
                                            verdict.category === 'malicious' ? 'bg-red-600' : 
                                            verdict.category === 'suspicious' ? 'bg-orange-600' : 'bg-green-600'
                                        )} />
                                        <span className="text-blue-800">
                                            <span className="font-medium">{sandbox}:</span> {verdict.category.toUpperCase()}
                                            {verdict.verdict && ` - ${verdict.verdict}`}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* MITRE ATT&CK Tactics and Techniques */}
                    {attributes.tactic && attributes.tactic.length > 0 && (
                        <div className="mb-6">
                            <p className="text-sm font-semibold text-blue-900 mb-3">MITRE ATT&CK Tactics & Techniques:</p>
                            <div className="space-y-3">
                                {attributes.tactic.map((tactic, idx) => (
                                    <div key={idx} className="bg-white rounded-lg p-3 border border-blue-100">
                                        <p className="font-semibold text-sm text-slate-800">{tactic.name}</p>
                                        {tactic.description && (
                                            <p className="text-xs text-slate-600 mt-1">{tactic.description}</p>
                                        )}
                                        {tactic.id && (
                                            <p className="text-xs text-slate-500 mt-1 font-mono">ID: {tactic.id}</p>
                                        )}
                                        {tactic.technique && tactic.technique.length > 0 && (
                                            <div className="mt-2 ml-2 border-l-2 border-blue-300 pl-2">
                                                <p className="text-xs font-semibold text-slate-700 mb-1">Techniques:</p>
                                                {tactic.technique.map((tech, tIdx) => (
                                                    <div key={tIdx} className="text-xs text-slate-600 mb-1">
                                                        <span className="font-medium">• {tech.name}</span>
                                                        {tech.description && (
                                                            <p className="text-slate-500 ml-3">{tech.description}</p>
                                                        )}
                                                        {tech.id && (
                                                            <p className="text-slate-500 ml-3 font-mono text-xs">{tech.id}</p>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Crowdsourced YARA Rules */}
                    {attributes.crowdsourced_yara_results && Object.keys(attributes.crowdsourced_yara_results).length > 0 && (
                        <div className="mb-6">
                            <p className="text-sm font-semibold text-blue-900 mb-3">Threat Detection Rules:</p>
                            <div className="space-y-2">
                                {Object.entries(attributes.crowdsourced_yara_results).map(([ruleName, ruleData], idx) => (
                                    <div key={idx} className="text-sm bg-white rounded-lg p-3 border border-blue-100">
                                        <p className="font-semibold text-slate-800">{ruleName}</p>
                                        {ruleData.description && (
                                            <p className="text-xs text-slate-600 mt-1">{ruleData.description}</p>
                                        )}
                                        {ruleData.source && (
                                            <p className="text-xs text-slate-500 mt-1">Source: {ruleData.source}</p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Tags */}
                    {tags.length > 0 && (
                        <div>
                            <p className="text-sm font-semibold text-blue-900 mb-3">File Classifications & Behaviors:</p>
                            <div className="flex flex-wrap gap-2">
                                {tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="px-3 py-1 bg-blue-200 text-blue-900 text-xs font-semibold rounded-full"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </motion.div>
            )}

            {/* File Information */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 mb-8"
            >
                <h3 className="text-lg font-bold text-slate-800 mb-4">File Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {attributes.sha256 && (
                        <div>
                            <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1">SHA-256 Hash</p>
                            <p className="text-xs text-slate-700 break-all font-mono bg-slate-50 p-2 rounded">{attributes.sha256}</p>
                        </div>
                    )}
                    {attributes.md5 && (
                        <div>
                            <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1">MD5 Hash</p>
                            <p className="text-xs text-slate-700 break-all font-mono bg-slate-50 p-2 rounded">{attributes.md5}</p>
                        </div>
                    )}
                    {attributes.sha1 && (
                        <div>
                            <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1">SHA-1 Hash</p>
                            <p className="text-xs text-slate-700 break-all font-mono bg-slate-50 p-2 rounded">{attributes.sha1}</p>
                        </div>
                    )}
                    {attributes.size && (
                        <div>
                            <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1">File Size</p>
                            <p className="text-sm text-slate-700">{(attributes.size / 1024 / 1024).toFixed(2)} MB ({attributes.size.toLocaleString()} bytes)</p>
                        </div>
                    )}
                    {attributes.type_description && (
                        <div>
                            <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1">File Type</p>
                            <p className="text-sm text-slate-700">{attributes.type_description}</p>
                        </div>
                    )}
                    {attributes.magic && (
                        <div>
                            <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1">Magic Bytes</p>
                            <p className="text-sm text-slate-700">{attributes.magic}</p>
                        </div>
                    )}
                    {attributes.last_modification_date && (
                        <div>
                            <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1">Last Modified</p>
                            <p className="text-sm text-slate-700">{new Date(attributes.last_modification_date * 1000).toLocaleString()}</p>
                        </div>
                    )}
                    {attributes.creation_date && (
                        <div>
                            <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1">Creation Date</p>
                            <p className="text-sm text-slate-700">{new Date(attributes.creation_date * 1000).toLocaleString()}</p>
                        </div>
                    )}
                    {attributes.first_submission_date && (
                        <div>
                            <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1">First Submitted</p>
                            <p className="text-sm text-slate-700">{new Date(attributes.first_submission_date * 1000).toLocaleString()}</p>
                        </div>
                    )}
                    {attributes.last_analysis_date && (
                        <div>
                            <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1">Last Analyzed</p>
                            <p className="text-sm text-slate-700">{new Date(attributes.last_analysis_date * 1000).toLocaleString()}</p>
                        </div>
                    )}
                    {attributes.last_submission_date && (
                        <div>
                            <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1">Last Submitted</p>
                            <p className="text-sm text-slate-700">{new Date(attributes.last_submission_date * 1000).toLocaleString()}</p>
                        </div>
                    )}
                </div>
            </motion.div>

            {/* Antivirus Engines Details - Always Expanded, No Scroll */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="bg-white rounded-xl p-6 shadow-sm border border-slate-200"
            >
                <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Antivirus Engine Detections ({totalDetections > 0 ? totalDetections : 'None'})
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                    Showing results from {engines.length} antivirus engines
                </p>
                <div className="space-y-2">
                    {engines.map(([engine, result], idx) => (
                        <EngineResult
                            key={engine}
                            engine={engine}
                            result={result}
                            delay={0.05 * idx}
                        />
                    ))}
                </div>
            </motion.div>
        </div>
    );
};

export default ScanResults;
