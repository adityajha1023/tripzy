import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react'

function Footer() {
    const navigate = useNavigate()

    return (
        <footer id='footer' className="bg-zinc-950 text-gray-300 mt-20">
            <div className="max-w-7xl mx-auto w-full px-6 md:px-36">
                {/* Main Footer Content */}
                <div className="py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand Section */}
                    <div>
                        <h3 className="text-xl md:text-2xl font-bold text-white mb-3">Tripzy</h3>
                        <p className="text-sm md:text-sm text-gray-400">
                            Your ultimate travel companion for discovering unforgettable journeys across India.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-base md:text-lg font-semibold text-white mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            <li>
                                <button onClick={() => navigate('/')} className="text-sm hover:text-blue-400 transition-colors duration-200">
                                    Home
                                </button>
                            </li>
                            <li>
                                <button onClick={() => navigate('/about')} className="text-sm hover:text-blue-400 transition-colors duration-200">
                                    About Us
                                </button>
                            </li>
                            <li>
                                <a href="#" className="text-sm hover:text-blue-400 transition-colors duration-200">
                                    Destinations
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-sm hover:text-blue-400 transition-colors duration-200">
                                    Contact
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-base md:text-lg font-semibold text-white mb-4">Get in Touch</h4>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-2 text-sm">
                                <Mail size={16} className="text-blue-400" />
                                <a href="mailto:support@tripzy.com" className="hover:text-blue-400 transition-colors duration-200">
                                    support@tripzy.com
                                </a>
                            </li>
                            <li className="flex items-center gap-2 text-sm">
                                <Phone size={16} className="text-blue-400" />
                                <a href="tel:+919876543210" className="hover:text-blue-400 transition-colors duration-200">
                                    +91 98765 43210
                                </a>
                            </li>
                            <li className="flex items-center gap-2 text-sm">
                                <MapPin size={16} className="text-blue-400" />
                                <span>New Delhi, India</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-gray-800"></div>

                {/* Bottom Footer */}
                <div className="py-6 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-gray-500">
                        © 2025 Tripzy. All rights reserved. Made with Love by Aditya Kumar Jha.
                    </p>

                    {/* Social Icons */}
                    <div className="flex gap-4">
                        <a
                            href="#"
                            className="text-gray-400 hover:text-blue-400 transition-colors duration-200"
                            aria-label="Facebook"
                        >
                            <Facebook size={20} />
                        </a>
                        <a
                            href="#"
                            className="text-gray-400 hover:text-blue-400 transition-colors duration-200"
                            aria-label="Twitter"
                        >
                            <Twitter size={20} />
                        </a>
                        <a
                            href="#"
                            className="text-gray-400 hover:text-blue-400 transition-colors duration-200"
                            aria-label="Instagram"
                        >
                            <Instagram size={20} />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
