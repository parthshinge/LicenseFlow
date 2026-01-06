
import React from 'react';

const Hero = () => {
    return (
        <section id="home" className="hero-section">
            <div className="hero-glow"></div>
            <div className="container grid md:grid-cols-2 gap-8 items-center" style={{ minHeight: 'calc(100vh - 80px)', paddingTop: '100px' }}>

                <div className="hero-content flex flex-col gap-6 md:text-left text-center md:items-start items-center">
                    <div className="badge glass">
                        <span className="badge-dot"></span> AI-Powered Compliance 2.0
                    </div>

                    <h1 className="hero-title">
                        Ship Code Fast, <br />
                        <span className="gradient-text-accent">Stay Compliant.</span>
                    </h1>

                    <p className="hero-subtitle">
                        LicenseFlow helps developers instantly validate open-source licenses, detect risks, and automate compliance with advanced AI scanning.
                    </p>

                    <div className="flex gap-4 flex-col sm:flex-row w-full sm:w-auto">
                        <button className="btn btn-primary">Start Scanning Now</button>
                        <button className="btn btn-outline">Integrate w/ GitHub</button>
                    </div>

                    <div className="stats-row flex gap-8 mt-4">
                        <div className="stat-item">
                            <h3 className="gradient-text text-2xl font-bold">2.5M+</h3>
                            <p className="text-secondary text-sm">Licenses Indexed</p>
                        </div>
                        <div className="stat-item">
                            <h3 className="gradient-text text-2xl font-bold">100%</h3>
                            <p className="text-secondary text-sm">Audit Ready</p>
                        </div>
                    </div>
                </div>

                <div className="hero-visual relative flex justify-center">
                    <div className="scanner-card glass animate-float p-6" style={{ width: '100%', maxWidth: '480px' }}>
                        <div className="flex justify-between items-center mb-6">
                            <div className="flex gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                            </div>
                            <div className="text-xs text-secondary">PROJECT_SCAN_v0.1</div>
                        </div>

                        <div className="scan-item">
                            <div className="flex justify-between text-sm mb-1">
                                <span>react-dom</span>
                                <span className="text-green-400">MIT (Compatible)</span>
                            </div>
                            <div className="progress-bar mb-4"><div className="fill" style={{ width: '100%' }}></div></div>
                        </div>

                        <div className="scan-item">
                            <div className="flex justify-between text-sm mb-1">
                                <span>axios</span>
                                <span className="text-green-400">MIT (Compatible)</span>
                            </div>
                            <div className="progress-bar mb-4"><div className="fill" style={{ width: '100%' }}></div></div>
                        </div>

                        <div className="scan-item">
                            <div className="flex justify-between text-sm mb-1">
                                <span>gpl-library-x</span>
                                <span className="text-red-400">GPL-3.0 (Conflict)</span>
                            </div>
                            <div className="progress-bar alert mb-4"><div className="fill" style={{ width: '100%' }}></div></div>
                        </div>

                        <div className="scan-result glass mt-6 p-4 flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center text-red-400 font-bold">!</div>
                            <div>
                                <h4 className="font-bold text-sm">Compliance Risk Detected</h4>
                                <p className="text-xs text-secondary">GPL-3.0 conflicts with proprietary license.</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Hero;
