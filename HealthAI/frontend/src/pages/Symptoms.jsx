import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Search, AlertCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';

// English keys — always sent to backend for ML matching
const SYMPTOM_KEYS = [
    "Fever", "Fatigue", "Weakness", "Chills", "Sweating", "Body pain", "Muscle pain",
    "Joint pain", "Weight loss", "Weight gain", "Headache", "Dizziness", "Fainting",
    "Confusion", "Memory loss", "Trembling", "Seizures", "Numbness", "Tingling sensation",
    "Difficulty concentrating", "Cough", "Dry cough", "Sore throat", "Runny nose",
    "Nasal congestion", "Sneezing", "Shortness of breath", "Wheezing", "Chest tightness",
    "Difficulty breathing", "Chest pain", "Palpitations", "Rapid heartbeat",
    "Cold hands and feet", "Stomach pain", "Nausea", "Vomiting", "Diarrhea", "Constipation",
    "Bloating", "Loss of appetite", "Heartburn", "Indigestion", "Abdominal cramps",
    "Frequent urination", "Burning urination", "Blood in urine", "Dark urine", "Rash",
    "Itching", "Dry skin", "Swelling", "Redness", "Blurred vision", "Eye pain", "Ear pain",
    "Hearing loss", "Mouth ulcers", "Severe chest pain", "Severe dehydration",
    "Loss of consciousness", "Difficulty speaking", "Sudden weakness on one side"
];

function Symptoms() {
    const [selected, setSelected] = useState([]);
    const [search, setSearch] = useState("");
    const navigate = useNavigate();
    const { t } = useTranslation();

    // Filter based on translated label, but track by English key
    const filteredSymptoms = SYMPTOM_KEYS.filter(key =>
        t(`symptomList.${key}`).toLowerCase().includes(search.toLowerCase()) ||
        key.toLowerCase().includes(search.toLowerCase())
    );

    const toggleSymptom = (key) => {
        if (selected.includes(key)) {
            setSelected(selected.filter(s => s !== key));
        } else {
            setSelected([...selected, key]);
        }
    };

    const handleAnalyze = () => {
        if (selected.length === 0) return;
        // Always pass English keys to backend
        navigate('/analysis', { state: { symptoms: selected.map(k => k.toLowerCase()) } });
    };

    const isUrgent = selected.includes("Chest pain") || selected.includes("Shortness of breath");

    return (
        <div className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
                <h1 className="text-3xl font-bold text-slate-900 mb-4">{t('symptoms.title')}</h1>
                <p className="text-slate-600">{t('symptoms.subtitle')}</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 mb-8">
                <div className="relative mb-6">
                    <Search className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                    <input
                        type="text"
                        placeholder={t('symptoms.searchPlaceholder')}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
                    />
                </div>

                <div className="flex flex-wrap gap-3">
                    {filteredSymptoms.map(key => {
                        const isSymSelected = selected.includes(key);
                        return (
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                key={key}
                                onClick={() => toggleSymptom(key)}
                                className={`flex items-center gap-2 px-4 py-2.5 rounded-full border transition-all ${isSymSelected
                                    ? 'border-blue-600 bg-blue-50 text-blue-700 font-medium'
                                    : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-slate-50'
                                    }`}
                            >
                                {isSymSelected && <Check className="h-4 w-4" />}
                                {t(`symptomList.${key}`)}
                            </motion.button>
                        )
                    })}
                    {filteredSymptoms.length === 0 && (
                        <div className="text-slate-500 w-full text-center py-4">
                            {t('symptoms.noResults', { query: search })}
                        </div>
                    )}
                </div>
            </div>

            <div className="flex items-center justify-between bg-blue-600 p-6 rounded-2xl shadow-lg relative overflow-hidden">
                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between w-full gap-4">
                    <div className="text-white">
                        <h3 className="font-bold text-xl mb-1">{t('symptoms.selectedCount', { count: selected.length })}</h3>
                        <p className="text-blue-100 text-sm">{t('symptoms.readyText')}</p>
                    </div>
                    <button
                        onClick={handleAnalyze}
                        disabled={selected.length === 0}
                        className={`px-8 py-3 rounded-xl font-bold transition-all ${selected.length > 0
                            ? 'bg-white text-blue-600 hover:bg-slate-50 hover:shadow-md cursor-pointer'
                            : 'bg-white/20 text-white/50 cursor-not-allowed'
                            }`}
                    >
                        {t('symptoms.analyzeBtn')}
                    </button>
                </div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
            </div>

            {isUrgent ? (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6 bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl flex items-start gap-3">
                    <AlertCircle className="h-6 w-6 shrink-0 mt-0.5" />
                    <div>
                        <h4 className="font-bold">{t('symptoms.urgentTitle')}</h4>
                        <p className="text-sm mt-1">{t('symptoms.urgentText')}</p>
                    </div>
                </motion.div>
            ) : null}
        </div>
    );
}

export default Symptoms;
