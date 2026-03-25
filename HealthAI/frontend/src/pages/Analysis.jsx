import React, { useEffect, useState } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle, Download, ChevronLeft, Loader2, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

function Analysis() {
    const location = useLocation();
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
    const { user } = useAuth();
    const symptoms = location.state?.symptoms || [];

    const [loading, setLoading] = useState(true);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);

    const [hospitals, setHospitals] = useState([]);
    const [loadingHospitals, setLoadingHospitals] = useState(false);
    const [hospitalsError, setHospitalsError] = useState(null);

    useEffect(() => {
        if (result && !loadingHospitals && hospitals.length === 0 && !hospitalsError) {
            fetchHospitals();
        }
    }, [result]);

    const fetchHospitals = () => {
        setLoadingHospitals(true);
        if (!navigator.geolocation) {
            setHospitalsError("Geolocation is not supported by your browser.");
            setLoadingHospitals(false);
            return;
        }

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                try {
                    const res = await fetch('http://localhost:5000/api/hospitals', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ 
                            lat: position.coords.latitude, 
                            lon: position.coords.longitude 
                        })
                    });
                    const data = await res.json();
                    if (res.ok) {
                        setHospitals(data.hospitals);
                    } else {
                        setHospitalsError(data.error || "Could not fetch hospitals");
                    }
                } catch (err) {
                    setHospitalsError("Network error: " + err.message);
                } finally {
                    setLoadingHospitals(false);
                }
            },
            (err) => {
                setHospitalsError("Could not access your location. Please enable location permissions in your browser.");
                setLoadingHospitals(false);
            }
        );
    };

    useEffect(() => {
        if (symptoms.length === 0) {
            navigate('/symptoms');
            return;
        }

        const analyzeSymptoms = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/analyze', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ symptoms, user: user?.name || user?.email || "User", language: i18n.language })
                });

                const data = await response.json();

                if (response.ok) {
                    setResult(data);
                } else {
                    setError(data.error || t('analysis.errorTitle'));
                }
            } catch (err) {
                setError(t('analysis.errorTitle') + ': ' + err.message);
            } finally {
                setLoading(false);
            }
        };

        setTimeout(() => { analyzeSymptoms(); }, 1500);
    }, []);

    const getSeverityStyle = (severity) => {
        switch (severity?.toLowerCase()) {
            case 'urgent': return 'bg-red-100 text-red-700 border-red-200';
            case 'moderate': return 'bg-amber-100 text-amber-700 border-amber-200';
            case 'mild': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
            default: return 'bg-blue-100 text-blue-700 border-blue-200';
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh]">
                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}>
                    <Loader2 className="h-12 w-12 text-blue-600" />
                </motion.div>
                <h2 className="text-xl font-bold mt-6 mb-2 text-slate-800">{t('analysis.loading')}</h2>
                <p className="text-slate-500 max-w-sm text-center">{t('analysis.loadingDesc')}</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="max-w-2xl mx-auto px-4 py-16 text-center">
                <div className="bg-red-50 text-red-700 p-8 rounded-2xl border border-red-100">
                    <AlertTriangle className="h-12 w-12 mx-auto mb-4" />
                    <h2 className="text-xl font-bold mb-2">{t('analysis.errorTitle')}</h2>
                    <p>{error}</p>
                    <Link to="/symptoms" className="mt-6 inline-block bg-white text-red-700 border border-red-200 px-6 py-2 rounded-lg font-medium hover:bg-red-100 transition">{t('analysis.tryAgain')}</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
            <Link to="/symptoms" className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 mb-8 transition-colors">
                <ChevronLeft className="h-4 w-4" /> {t('analysis.backBtn')}
            </Link>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-8 md:p-10 border-b border-slate-100">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6">
                        <div>
                            <h1 className="text-3xl font-extrabold text-slate-900 mb-2">{t('analysis.title')}</h1>
                            <p className="text-slate-500">{t('analysis.subtitle')}</p>
                        </div>
                        <div className={`px-4 py-2 rounded-full border font-bold text-sm tracking-wide uppercase flex items-center gap-2 ${getSeverityStyle(result.severity)}`}>
                            {result.severity === 'Urgent' ? <AlertTriangle className="h-4 w-4" /> : <CheckCircle className="h-4 w-4" />}
                            {result.severity} {t('analysis.priority')}
                        </div>
                    </div>
                </div>

                <div className="p-8 md:p-10 space-y-8 bg-slate-50/50">
                    <div>
                        <h3 className="text-sm uppercase tracking-wider font-semibold text-slate-400 mb-3">{t('analysis.condition')}</h3>
                        <div className="bg-white border border-slate-200 p-6 rounded-2xl flex justify-between items-center shadow-sm">
                            <span className="text-2xl font-bold text-blue-900">{result.disease}</span>
                            <div className="flex flex-col items-end">
                                <span className="text-sm text-slate-500 mb-1">{t('analysis.confidence')}</span>
                                <span className="text-xl font-bold text-emerald-600">{result.confidence}%</span>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-sm uppercase tracking-wider font-semibold text-slate-400 mb-3">{t('analysis.reportedSymptoms')}</h3>
                        <div className="flex flex-wrap gap-2">
                            {result.symptoms.map(s => (
                                <span key={s} className="px-3 py-1.5 bg-slate-100 text-slate-700 rounded-lg text-sm border border-slate-200">{s}</span>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-sm uppercase tracking-wider font-semibold text-slate-400 mb-3">{t('analysis.recommendation')}</h3>
                        <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-2xl">
                            <p className="text-blue-900 leading-relaxed text-lg">{result.recommendation}</p>
                        </div>
                    </div>
                </div>

                <div className="p-8 md:p-10 border-t border-slate-100 bg-white">
                    <div className="flex items-center gap-3 mb-6">
                        <MapPin className="h-6 w-6 text-red-500" />
                        <h3 className="text-xl font-bold text-slate-900">Nearby Hospitals & Clinics</h3>
                    </div>
                    
                    {loadingHospitals ? (
                        <div className="flex items-center gap-3 text-slate-500">
                            <Loader2 className="h-5 w-5 animate-spin" />
                            <span>Locating nearby medical facilities...</span>
                        </div>
                    ) : hospitalsError ? (
                        <div className="text-red-600 bg-red-50 p-4 rounded-lg border border-red-100 text-sm">
                            {hospitalsError}
                        </div>
                    ) : hospitals.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {hospitals.map((hospital, i) => (
                                <a key={i} href={hospital.maps_link} target="_blank" rel="noreferrer" className="flex flex-col p-4 rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all group bg-slate-50">
                                    <strong className="text-slate-800 text-lg group-hover:text-blue-700 transition-colors">{hospital.name}</strong>
                                    <span className="text-slate-500 text-sm mt-1">{hospital.distance} km away</span>
                                </a>
                            ))}
                        </div>
                    ) : (
                        <div className="text-slate-500 italic">No hospitals found nearby.</div>
                    )}
                </div>

                <div className="p-8 md:p-10 border-t border-slate-100 bg-slate-50 flex justify-between items-center">
                    <Link to="/reports" className="text-blue-600 font-medium hover:underline flex items-center gap-2">
                        {t('analysis.viewReports')}
                    </Link>
                    <button onClick={() => window.print()} className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors shadow-md flex items-center gap-2">
                        <Download className="h-4 w-4" /> {t('analysis.printSave')}
                    </button>
                </div>
            </motion.div>
        </div>
    );
}

export default Analysis;
