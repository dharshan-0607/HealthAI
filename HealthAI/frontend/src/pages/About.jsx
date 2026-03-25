import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

function About() {
    const { t } = useTranslation();

    return (
        <div className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 md:p-12"
            >
                <h1 className="text-4xl font-bold text-slate-900 mb-6">
                    {t('about.title').split('HealthAI')[0]}
                    <span className="text-slate-900">Health</span><span className="text-blue-600">AI</span>
                    {t('about.title').split('HealthAI')[1]}
                </h1>

                <div className="prose prose-blue max-w-none text-slate-600 space-y-6">
                    <p className="text-lg leading-relaxed">{t('about.missionText')}</p>

                    <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">{t('about.techTitle')}</h2>
                    <p>{t('about.techText')}</p>

                    <div className="bg-blue-50 border-l-4 border-blue-600 p-4 mt-8 rounded-r-lg">
                        <p className="text-sm text-blue-800 m-0 font-medium">
                            <strong>{t('about.disclaimerTitle')}:</strong> {t('about.disclaimerText')}
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}

export default About;
