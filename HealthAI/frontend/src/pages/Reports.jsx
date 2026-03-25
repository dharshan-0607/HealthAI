import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { db } from '../lib/firebase';
import { FileText, Download, Calendar, Activity, AlertCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';

function Reports() {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const { t } = useTranslation();

    useEffect(() => {
        setTimeout(() => {
            setReports([
                { id: 1, disease: "Viral Infection (e.g., Flu)", severity: "Moderate", date: new Date().toLocaleDateString(), symptoms: ["Cough", "Fever"], confidence: 88 },
                { id: 2, disease: "Tension Headache", severity: "Mild", date: "10/12/2025", symptoms: ["Headache", "Fatigue"], confidence: 75 }
            ]);
            setLoading(false);
        }, 1000);
    }, []);

    if (loading) {
        return (
            <div className="max-w-4xl mx-auto px-4 py-16 flex justify-center">
                <div className="animate-pulse flex flex-col items-center">
                    <div className="h-12 w-12 bg-slate-200 rounded-full mb-4"></div>
                    <div className="h-4 w-32 bg-slate-200 rounded"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
            <div className="mb-10">
                <h1 className="text-3xl font-extrabold text-slate-900 mb-2">{t('reports.title')}</h1>
                <p className="text-slate-500">{t('reports.subtitle')}</p>
            </div>

            <div className="space-y-6">
                {reports.length === 0 ? (
                    <div className="bg-white p-12 rounded-3xl text-center border border-slate-100 shadow-sm">
                        <FileText className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                        <h3 className="text-lg font-bold text-slate-900 mb-2">{t('reports.emptyTitle')}</h3>
                        <p className="text-slate-500 mb-6">{t('reports.emptyText')}</p>
                        <Link to="/symptoms" className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors">
                            {t('reports.checkNow')}
                        </Link>
                    </div>
                ) : (
                    reports.map((report, index) => (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            key={report.id}
                            className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:shadow-md transition-shadow"
                        >
                            <div className="flex items-start gap-4">
                                <div className="bg-blue-50 p-3 rounded-xl text-blue-600 shrink-0">
                                    <Activity className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-slate-900">{report.disease}</h3>
                                    <div className="flex items-center gap-4 mt-2 text-sm text-slate-500">
                                        <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> {report.date}</span>
                                        <span className="flex items-center gap-1"><AlertCircle className="h-4 w-4" /> {report.severity} {t('analysis.priority')}</span>
                                    </div>
                                    <div className="mt-3 flex flex-wrap gap-2">
                                        {report.symptoms.map(s => (
                                            <span key={s} className="px-2 py-1 bg-slate-50 border border-slate-100 rounded text-xs text-slate-600">{s}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={() => window.print()}
                                className="shrink-0 flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-slate-100 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 text-slate-700 font-bold rounded-xl transition-all"
                            >
                                <Download className="h-4 w-4" /> {t('analysis.printSave')}
                            </button>
                        </motion.div>
                    ))
                )}
            </div>
        </div>
    );
}

export default Reports;
