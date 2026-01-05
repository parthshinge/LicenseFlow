
import React from 'react';

const icons = {
    ai: (
        <svg className="w-6 h-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
    ),
    shield: (
        <svg className="w-6 h-6 text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
    ),
    scan: (
        <svg className="w-6 h-6 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
    )
};

const features = [
    {
        icon: icons.ai,
        title: "AI Recommendations",
        desc: "Not sure which license to pick? Let our AI analyze your project goal and suggest the safest open-source license."
    },
    {
        icon: icons.scan,
        title: "Automated Scanning",
        desc: "Connect your repo or upload package.json. We instantly audit every dependency for license conflicts and vulnerabilities."
    },
    {
        icon: icons.shield,
        title: "Compliance Shield",
        desc: "Generate audit-ready reports and legal notices automatically. Protect your organization from IP litigation risks."
    }
];

const Features = () => {
    return (
        <section id="features" className="py-20 relative">
            <div className="container">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold mb-4">Why use LicenseFlow?</h2>
                    <p className="text-secondary max-w-2xl mx-auto">
                        Modern development moves fast. Don't let compliance slow you down.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {features.map((f, i) => (
                        <div key={i} className="feature-card glass p-8 rounded-2xl hover:bg-white/5 transition-colors cursor-default border-t border-white/10">
                            <div className="icon-box w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-6">
                                {f.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                            <p className="text-secondary text-sm leading-relaxed">
                                {f.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
