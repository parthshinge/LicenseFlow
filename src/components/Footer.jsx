
import React from 'react';

const Footer = () => {
    return (
        <footer className="py-12 border-t border-white/10 mt-12 bg-black/20 backdrop-blur-lg">
            <div className="container grid md:grid-cols-4 gap-8">
                <div className="col-span-1 md:col-span-2">
                    <div className="flex items-center gap-2 mb-4">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-pink-500 flex items-center justify-center text-white font-bold">L</div>
                        <span className="text-xl font-bold">LicenseFlow</span>
                    </div>
                    <p className="text-secondary text-sm max-w-sm">
                        AI-powered open source compliance for modern engineering teams.
                        Automate your dependency audits relative to your project's legal requirements.
                    </p>
                </div>

                <div>
                    <h4 className="font-bold mb-4">Product</h4>
                    <ul className="space-y-2 text-sm text-secondary">
                        <li><a href="#" className="hover:text-white">Features</a></li>
                        <li><a href="#" className="hover:text-white">Integrations</a></li>
                        <li><a href="#" className="hover:text-white">Pricing</a></li>
                        <li><a href="#" className="hover:text-white">Changelog</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold mb-4">Legal</h4>
                    <ul className="space-y-2 text-sm text-secondary">
                        <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                        <li><a href="#" className="hover:text-white">Cookie Policy</a></li>
                    </ul>
                </div>
            </div>
            <div className="container mt-12 pt-8 border-t border-white/5 text-center text-xs text-secondary">
                &copy; {new Date().getFullYear()} LicenseFlow Inc. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
