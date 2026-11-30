/* ========================================
   HÖRBUCH-KONFIGURATION
======================================== */

window.BOOK = {

    // Titel des Hörbuchs
    title: 'Winterlicht im Tannendgrund',

    // Freischaltungsdatum des ersten Kapitels
    start: '2026-12-01',

    // Vorschaumodus:
    // true  = Alle Kapitel sind freigeschaltet
    // false = Täglich wird ein Kapitel freigeschaltet
    preview: false,


    /* ========================================
       KAPITEL UND AUDIODATEIEN
    ======================================== */

    // Automatische Erstellung von 24 Kapiteln
    chapters: Array.from({ length: 24 }, (_, i) => ({

        // Kapitelbezeichnung (Kapitel 1 bis Kapitel 24)
        title: 'Kapitel ' + (i + 1),

        // Dateipfad zur jeweiligen M4A-Audiodatei
        // Beispiel: audio/kapitel01.m4a
        src: 'audio/kapitel' + String(i + 1).padStart(2, '0') + '.m4a'

    }))

};
