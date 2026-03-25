import React, { useEffect, useState } from 'react';
import { Globe } from 'lucide-react';

function TranslationWidget() {
    const [showGoogleTranslate, setShowGoogleTranslate] = useState(false);

    useEffect(() => {
        // Prevent double initialization in React Strict Mode
        if (window.googleTranslateInitialized) return;
        window.googleTranslateInitialized = true;

        // Load Google Translate script
        if (!window.google) {
            const script = document.createElement('script');
            script.async = true;
            script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
            script.onerror = () => console.log('Google Translate widget failed to load');
            document.head.appendChild(script);

            window.googleTranslateElementInit = () => {
                try {
                    const container = document.getElementById('google_translate_element');
                    if (container) container.innerHTML = ''; // clear any existing duplicates
                    new window.google.translate.TranslateElement(
                        {
                            pageLanguage: 'en',
                            includedLanguages: 'en,es,fr,de,it,pt,ru,ja,ko,zh-CN,hi,ta,ar,bn,te,mr,gu',
                            layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
                            autoDisplay: false
                        },
                        'google_translate_element'
                    );
                } catch (e) {
                    console.log('Error initializing Google Translate:', e);
                }
            };
        }
    }, []);

    return (
        <div className="relative">
            <button
                onClick={() => setShowGoogleTranslate(!showGoogleTranslate)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
                title="Translate Page"
            >
                <Globe className="h-4 w-4" />
                <span className="text-sm font-medium">Translate</span>
            </button>
            
            <div className={`absolute right-0 mt-2 bg-white rounded-lg shadow-lg p-3 z-50 border border-slate-200 ${showGoogleTranslate ? 'block' : 'hidden'}`}>
                <div id="google_translate_element" className="translate-widget"></div>
            </div>

            {/* Hide default Google Translate toolbar */}
            <style>{`
                .goog-te-gadget {
                    font-family: Arial, sans-serif !important;
                }
                .goog-te-gadget .goog-te-combo {
                    background-color: #f1f5f9 !important;
                    border: 1px solid #e2e8f0 !important;
                    border-radius: 6px !important;
                    font-size: 13px !important;
                    padding: 5px 8px !important;
                }
                .translate-widget .goog-te-gadget {
                    background-color: transparent !important;
                }
            `}</style>
        </div>
    );
}

export default TranslationWidget;
