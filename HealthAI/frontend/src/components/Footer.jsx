import React from 'react';
import { Activity, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

function Footer() {
    const { t } = useTranslation();

    return (
        <footer className="bg-slate-900 text-slate-300 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                    <Link to="/" className="flex items-center gap-2 mb-4">
                        <Activity className="h-8 w-8 text-blue-500" />
                        <span className="font-bold text-2xl text-white tracking-tight">Health<span className="text-blue-500">AI</span></span>
                    </Link>
                    <p className="text-sm leading-relaxed mb-4">{t('footer.tagline')}</p>
                </div>

                <div>
                    <h3 className="text-lg font-semibold text-white mb-4">{t('nav.symptoms')}</h3>
                    <ul className="space-y-2 text-sm">
                        <li><Link to="/symptoms" className="hover:text-blue-400 transition-colors">{t('nav.symptoms')}</Link></li>
                        <li><Link to="/reports" className="hover:text-blue-400 transition-colors">{t('nav.reports')}</Link></li>
                        <li><Link to="/about" className="hover:text-blue-400 transition-colors">{t('nav.about')}</Link></li>
                        <li><Link to="/contact" className="hover:text-blue-400 transition-colors">{t('nav.contact')}</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-lg font-semibold text-white mb-4">{t('contact.title')}</h3>
                    <ul className="space-y-3 text-sm">
                        <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-blue-500" /> 123 Innovation Drive, Tech City</li>
                        <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-blue-500" /> +1 (555) 123-4567</li>
                        <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-blue-500" /> support@healthai.app</li>
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-800 text-center text-sm">
                <p>&copy; {new Date().getFullYear()} HealthAI. {t('footer.rights')}</p>
                <p className="mt-1 text-slate-500 text-xs">{t('footer.disclaimer')}</p>
            </div>
        </footer>
    );
}

export default Footer;
