import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

function Contact() {
    const [submitted, setSubmitted] = useState(false);
    const { t } = useTranslation();

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
    };

    return (
        <div className="max-w-3xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden"
            >
                <div className="bg-blue-600 px-8 py-10 text-white text-center">
                    <h1 className="text-3xl font-bold mb-2">{t('contact.title')}</h1>
                    <p className="text-blue-100">{t('contact.subtitle')}</p>
                </div>

                <div className="p-8 md:p-12">
                    {submitted ? (
                        <div className="bg-emerald-50 text-emerald-700 p-6 rounded-xl text-center font-medium border border-emerald-100">
                            {t('contact.successMsg')}
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                                    {t('contact.nameLabel')}
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    required
                                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
                                    placeholder={t('contact.namePlaceholder')}
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                                    {t('contact.emailLabel')}
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    required
                                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
                                    placeholder={t('contact.emailPlaceholder')}
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
                                    {t('contact.messageLabel')}
                                </label>
                                <textarea
                                    id="message"
                                    rows="5"
                                    required
                                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all resize-none"
                                    placeholder={t('contact.messagePlaceholder')}
                                ></textarea>
                            </div>

                            <button type="submit" className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-md">
                                {t('contact.sendBtn')}
                            </button>
                        </form>
                    )}
                </div>
            </motion.div>
        </div>
    );
}

export default Contact;
