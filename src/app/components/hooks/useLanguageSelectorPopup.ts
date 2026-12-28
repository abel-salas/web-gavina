'use client';

import { useState, useEffect } from 'react';

export function useLanguageSelectorPopup() {
    const [showPopup, setShowPopup] = useState(false);

    useEffect(() => {
        // Solo en el cliente, verificar parámetros de URL
        if (typeof window === 'undefined') return;

        const url = new URL(window.location.href);
        if (url.searchParams.get('selectLang') !== 'true') return;

        // Limpiar la URL del parámetro para evitar indexación
        url.searchParams.delete('selectLang');

        // Reemplazar la URL en el historial sin recargar la página
        window.history.replaceState({}, '', url.pathname + url.search);

        const frame = requestAnimationFrame(() => setShowPopup(true));
        return () => cancelAnimationFrame(frame);
    }, []); // Solo se ejecuta una vez al montar

    const closePopup = () => {
        setShowPopup(false);
    };

    return {
        showPopup,
        closePopup
    };
}