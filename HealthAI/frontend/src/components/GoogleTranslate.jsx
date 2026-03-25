import React, { useEffect } from 'react';

function GoogleTranslate() {
    useEffect(() => {
        // Load Google Translate script
        if (!window.google) {
            const script = document.createElement('script');
            script.async = true;
            script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
            document.body.appendChild(script);

            window.googleTranslateElementInit = () => {
                new window.google.translate.TranslateElement(
                    {
                        pageLanguage: 'en',
                        includedLanguages: 'en,es,fr,de,it,pt,ru,ja,ko,zh-CN,hi,ta,ar',
                        layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE
                    },
                    'google_translate_element'
                );
            };
        }
    }, []);

    return (
        <div id="google_translate_element" />
    );
}

export default GoogleTranslate;
