import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Activity, ShieldCheck, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation, Trans } from 'react-i18next';

function Home() {
    const { t } = useTranslation();

    return (
        <div className="w-full">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-white py-20 lg:py-32">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 font-medium text-sm mb-6">
                                <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse"></span>
                                {t('home.badge')}
                            </div>
                            <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
                                <Trans i18nKey="home.headline" components={{ 1: <span className="text-blue-600" /> }} />
                            </h1>
                            <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-lg">
                                {t('home.subtext')}
                            </p>
                            <div className="flex gap-4">
                                <Link to="/symptoms" className="bg-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center gap-2">
                                    {t('home.btnCheck')} <ArrowRight className="h-5 w-5" />
                                </Link>
                                <Link to="/about" className="bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-full font-bold text-lg hover:bg-slate-50 transition-all">
                                    {t('home.btnLearn')}
                                </Link>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="relative hidden lg:block"
                        >
                            <div className="absolute inset-0 bg-blue-100 rounded-full blur-3xl opacity-50 transform translate-x-10 translate-y-10"></div>
                            <img
                                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                alt="Medical Professional"
                                className="relative z-10 rounded-3xl shadow-2xl object-cover h-[500px] w-full"
                            />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="bg-slate-50 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-slate-900 mb-4">{t('home.whyTitle')}</h2>
                        <p className="text-slate-600 max-w-2xl mx-auto">{t('home.whySub')}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <motion.div whileHover={{ y: -10 }} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 transition-all">
                            <div className="h-14 w-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6 text-blue-600">
                                <Activity className="h-7 w-7" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">{t('home.feat1Title')}</h3>
                            <p className="text-slate-600 leading-relaxed">{t('home.feat1Desc')}</p>
                        </motion.div>

                        <motion.div whileHover={{ y: -10 }} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 transition-all">
                            <div className="h-14 w-14 bg-emerald-50 rounded-xl flex items-center justify-center mb-6 text-emerald-600">
                                <ShieldCheck className="h-7 w-7" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">{t('home.feat2Title')}</h3>
                            <p className="text-slate-600 leading-relaxed">{t('home.feat2Desc')}</p>
                        </motion.div>

                        <motion.div whileHover={{ y: -10 }} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 transition-all">
                            <div className="h-14 w-14 bg-purple-50 rounded-xl flex items-center justify-center mb-6 text-purple-600">
                                <Clock className="h-7 w-7" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">{t('home.feat3Title')}</h3>
                            <p className="text-slate-600 leading-relaxed">{t('home.feat3Desc')}</p>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Home;
