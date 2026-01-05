
import React, { useState } from 'react';

const ComplianceScanner = () => {
    const [jsonInput, setJsonInput] = useState(`{
  "dependencies": {
    "react": "^18.2.0",
    "axios": "^1.4.0",
    "evil-library": "^3.0.0"
  }
}`);
    const [analyzing, setAnalyzing] = useState(false);
    const [result, setResult] = useState(null);

    const handleScan = () => {
        setAnalyzing(true);
        setResult(null);
        // Simulate API delay
        setTimeout(() => {
            setAnalyzing(false);
            setResult({
                score: 85,
                issues: [
                    { pkg: 'evil-library', license: 'GPL-3.0', status: 'conflict', desc: 'Incompatible with project license (MIT)' }
                ],
                safe: [
                    { pkg: 'react', license: 'MIT' },
                    { pkg: 'axios', license: 'MIT' }
                ]
            });
        }, 1500);
    };

    return (
        <section id="demo" className="py-20">
            <div className="container">
                <div className="glass rounded-3xl p-8 md:p-12 overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl -mr-20 -mt-20"></div>

                    <div className="relative z-10 grid md:grid-cols-2 gap-12">
                        <div>
                            <h2 className="text-3xl font-bold mb-6">Try it yourself</h2>
                            <p className="text-secondary mb-8">
                                Paste your <code className="bg-white/10 px-2 py-1 rounded text-pink-300">package.json</code> or dependency file here to see how LicenseFlow analyzes risks in real-time.
                            </p>

                            <div className="mock-editor bg-gray-900 rounded-xl border border-white/10 overflow-hidden">
                                <div className="flex items-center gap-2 px-4 py-2 bg-black/20 border-b border-white/5">
                                    <span className="w-3 h-3 rounded-full bg-red-500"></span>
                                    <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                                    <span className="w-3 h-3 rounded-full bg-green-500"></span>
                                    <span className="text-xs text-secondary ml-2">package.json</span>
                                </div>
                                <textarea
                                    className="w-full h-48 bg-transparent p-4 text-sm font-mono text-blue-300 outline-none resize-none"
                                    value={jsonInput}
                                    onChange={(e) => setJsonInput(e.target.value)}
                                ></textarea>
                            </div>

                            <button
                                onClick={handleScan}
                                disabled={analyzing}
                                className="mt-6 btn btn-primary w-full md:w-auto"
                            >
                                {analyzing ? 'Analyzing Dependencies...' : 'Run Compliance Check'}
                            </button>
                        </div>

                        <div className="flex items-center justify-center">
                            {!result && !analyzing && (
                                <div className="text-center text-secondary opacity-50">
                                    <svg className="w-16 h-16 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                    <p>Results will appear here</p>
                                </div>
                            )}

                            {analyzing && (
                                <div className="text-center">
                                    <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                                    <p className="text-indigo-400">Scanning registry...</p>
                                </div>
                            )}

                            {result && (
                                <div className="w-full animate-float">
                                    <div className="card glass p-6 rounded-xl border-l-4 border-red-500">
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <h4 className="text-lg font-bold">Audit Report</h4>
                                                <p className="text-xs text-secondary">Found 1 High Risk Issue</p>
                                            </div>
                                            <div className="text-2xl font-bold text-yellow-400">{result.score}/100</div>
                                        </div>

                                        <div className="space-y-3">
                                            {result.issues.map((issue, idx) => (
                                                <div key={idx} className="bg-red-500/10 p-3 rounded border border-red-500/30 flex justify-between items-center text-sm">
                                                    <span>{issue.pkg}</span>
                                                    <span className="text-red-400 font-bold">{issue.license}</span>
                                                </div>
                                            ))}
                                            {result.safe.map((pkg, idx) => (
                                                <div key={idx} className="bg-green-500/5 p-3 rounded border border-green-500/20 flex justify-between items-center text-sm">
                                                    <span>{pkg.pkg}</span>
                                                    <span className="text-green-400">{pkg.license}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ComplianceScanner;
