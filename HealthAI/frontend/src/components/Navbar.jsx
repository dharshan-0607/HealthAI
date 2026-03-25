import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Activity, Menu, X, Globe, LogOut } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import TranslationWidget from './TranslationWidget';

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
    const { user, logout } = useAuth();

    const languages = [
        { code: 'en', label: 'EN' },
        { code: 'hi', label: 'हि' },
        { code: 'ta', label: 'த' },
    ];

    const links = [
        { nameKey: 'nav.home', path: '/' },
        { nameKey: 'nav.aiChecker', path: '/ai-checker' },
        { nameKey: 'nav.symptoms', path: '/symptoms' },
        { nameKey: 'nav.reports', path: '/reports' },
        { nameKey: 'nav.about', path: '/about' },
        { nameKey: 'nav.contact', path: '/contact' },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center gap-2">
                            <Activity className="h-8 w-8 text-blue-600" />
                            <span className="font-bold text-2xl text-slate-900 tracking-tight">Health<span className="text-blue-600">AI</span></span>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-6">
                        {links.map((link) => (
                            <Link
                                key={link.nameKey}
                                to={link.path}
                                className={`text-sm font-medium transition-colors hover:text-blue-600 ${isActive(link.path) ? 'text-blue-600 font-bold' : 'text-slate-600'}`}
                            >
                                {t(link.nameKey)}
                            </Link>
                        ))}
                        <Link to="/symptoms" className="bg-blue-600 text-white px-5 py-2.5 rounded-full font-medium hover:bg-blue-700 transition-all shadow-md hover:shadow-lg">
                            {t('nav.checkSymptoms')}
                        </Link>

                        {/* User Info & Auth */}
                        <div className="flex items-center gap-3 pl-3 border-l border-slate-200">
                            {user ? (
                                <>
                                    <div className="text-right">
                                        <p className="text-sm font-medium text-slate-900">{user.name || user.email}</p>
                                        {user.isGuest && <p className="text-xs text-slate-500">Guest</p>}
                                    </div>
                                    <button
                                        onClick={() => {
                                            logout();
                                            navigate('/');
                                        }}
                                        className="text-slate-600 hover:text-red-600 transition-colors"
                                        title="Logout"
                                    >
                                        <LogOut className="h-5 w-5" />
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link to="/login" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">
                                        {t('nav.login')}
                                    </Link>
                                    <Link to="/signup" className="bg-blue-600 text-white px-4 py-2 rounded-full font-medium hover:bg-blue-700 transition-all">
                                        {t('nav.signup')}
                                    </Link>
                                </>
                            )}
                        </div>

                        {/* Language Switcher */}
                        <div className="flex items-center gap-1 bg-slate-100 rounded-full px-1 py-1 border border-slate-200">
                            <Globe className="h-3.5 w-3.5 text-slate-400 ml-1.5" />
                            {languages.map(({ code, label }) => (
                                <button
                                    key={code}
                                    onClick={() => i18n.changeLanguage(code)}
                                    className={`text-xs font-semibold px-2.5 py-1 rounded-full transition-all ${
                                        i18n.language.startsWith(code)
                                            ? 'bg-blue-600 text-white shadow-sm'
                                            : 'text-slate-500 hover:text-slate-800'
                                    }`}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>

                        {/* Google Translate Widget */}
                        <TranslationWidget />
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="flex items-center gap-2 md:hidden">
                        {/* Mobile Language Switcher */}
                        <div className="flex items-center gap-0.5 bg-slate-100 rounded-full px-1 py-1 border border-slate-200">
                            {languages.map(({ code, label }) => (
                                <button
                                    key={code}
                                    onClick={() => i18n.changeLanguage(code)}
                                    className={`text-xs font-semibold px-2 py-1 rounded-full transition-all ${
                                        i18n.language === code
                                            ? 'bg-blue-600 text-white shadow-sm'
                                            : 'text-slate-500'
                                    }`}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                        <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 hover:text-slate-900">
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-slate-100 shadow-xl absolute w-full pb-4">
                    <div className="px-4 pt-2 pb-3 space-y-1 sm:px-3">
                        {links.map((link) => (
                            <Link
                                key={link.nameKey}
                                to={link.path}
                                onClick={() => setIsOpen(false)}
                                className={`block px-3 py-2 rounded-md text-base font-medium ${isActive(link.path) ? 'text-blue-600 bg-blue-50' : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'}`}
                            >
                                {t(link.nameKey)}
                            </Link>
                        ))}
                        <Link to="/symptoms" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium bg-blue-600 text-white hover:bg-blue-700">
                            {t('nav.checkSymptoms')}
                        </Link>
                        
                        {/* Mobile Auth */}
                        <div className="border-t border-slate-100 pt-3 mt-3">
                            {user ? (
                                <>
                                    <p className="px-3 py-2 text-sm font-medium text-slate-900">{user.name || user.email}</p>
                                    <button
                                        onClick={() => {
                                            logout();
                                            navigate('/');
                                            setIsOpen(false);
                                        }}
                                        className="w-full text-left px-3 py-2 rounded-md text-slate-600 hover:text-red-600 hover:bg-red-50 font-medium flex items-center gap-2"
                                    >
                                        <LogOut className="h-4 w-4" />
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link to="/login" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-slate-600 hover:text-blue-600 hover:bg-slate-50 font-medium">
                                        {t('nav.login')}
                                    </Link>
                                    <Link to="/signup" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-white bg-blue-600 hover:bg-blue-700 font-medium">
                                        {t('nav.signup')}
                                    </Link>
                                </>
                            )}
                        </div>

                        {/* Mobile Google Translate */}
                        <div className="border-t border-slate-100 pt-3 mt-3">
                            <div className="px-3 py-2">
                                <TranslationWidget />
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}

export default Navbar;
