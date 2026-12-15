/* ==========================================================================
   VIDEO CV BUILDER – MODULO ESPORTAZIONE E SALVATAGGIO (js/export.js)
   Città dei mestieri della Svizzera italiana (CDMSI) – Edizione SEMO
   Richiede: js/data.js (VIDEOCV_DATA)
   ========================================================================== */

(function () {
    "use strict";

    const DATA = window.VIDEOCV_DATA;

    /* ======================================================================
       HELPER COPIA NEGLI APPUNTI (Con fallback per file:/// e PC Kiosk)
       ====================================================================== */
    function writeTextSafe(text) {
        if (navigator.clipboard && window.isSecureContext) {
            return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
        }
        return fallbackCopy(text);
    }

    function fallbackCopy(text) {
        return new Promise((resolve, reject) => {
            const tempArea = document.createElement("textarea");
            tempArea.value = text;
            tempArea.setAttribute("readonly", "");
            tempArea.style.position = "fixed";
            tempArea.style.top = "-9999px";
            tempArea.style.left = "-9999px";
            document.body.appendChild(tempArea);
            tempArea.select();

            try {
                const ok = document.execCommand("copy");
                document.body.removeChild(tempArea);
                if (ok) resolve();
                else reject(new Error("Copia non riuscita"));
            } catch (err) {
                document.body.removeChild(tempArea);
                reject(err);
            }
        });
    }

    /* ======================================================================
       1. SALVA PROGETTO SU FILE (.json per Drive / chiavetta)
       ====================================================================== */
    function exportProjectFile(stateObj, onSuccessToast) {
        const defaultName = "mio_videocv";
        const studentName = prompt(
            "Inserisci il tuo nome per salvare il file (potrai metterlo sul tuo Drive e riaprirlo la prossima volta):",
            defaultName
        );

        if (studentName === null) return; /* Operazione annullata */

        const cleanName = studentName.trim().replace(/[^a-zA-Z0-9_-]/g, "_") || defaultName;
        const fileName = `videocv_${cleanName}.json`;

        const jsonContent = JSON.stringify(stateObj, null, 2);
        const blob = new Blob([jsonContent], { type: "application/json;charset=utf-8" });
        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        setTimeout(() => URL.revokeObjectURL(url), 1000);

        if (typeof onSuccessToast === "function") {
            onSuccessToast(`File "${fileName}" scaricato! Ricordati di salvarlo sul tuo Drive.`);
        }
    }

    /* ======================================================================
       2. CARICA PROGETTO DA FILE (.json salvato in precedenza)
       ====================================================================== */
    function importProjectFile(event, onLoadedCallback) {
        const file = event.target.files && event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = function (e) {
            try {
                const parsed = JSON.parse(e.target.result);
                const isValid =
                    parsed &&
                    typeof parsed === "object" &&
                    ("fixed_intro" in parsed || "motAnswers" in parsed || "sector" in parsed);

                if (!isValid) {
                    throw new Error("Struttura file non riconosciuta");
                }

                if (typeof onLoadedCallback === "function") {
                    onLoadedCallback(parsed);
                }
            } catch (err) {
                alert(
                    "Attenzione: il file selezionato non è valido. Assicurati di aprire il file .json salvato con Video CV Builder!"
                );
            } finally {
                event.target.value = ""; /* Permette di ricaricare lo stesso file se necessario */
            }
        };

        reader.onerror = function () {
            alert("Errore durante la lettura del file. Riprova.");
            event.target.value = "";
        };

        reader.readAsText(file, "UTF-8");
    }

    /* ======================================================================
       3. COPIA NEGLI APPUNTI CON FEEDBACK VISIVO (--cdmsi-success)
       ====================================================================== */
    function copyToClipboard(scriptText, buttonEl, onSuccessToast) {
        if (!scriptText) return;

        writeTextSafe(scriptText)
            .then(() => {
                if (buttonEl) {
                    const originalText = buttonEl.textContent;
                    buttonEl.textContent = "✅ Testo Copiato!";
                    buttonEl.classList.add("btn-copied");
                    setTimeout(() => {
                        buttonEl.textContent = originalText;
                        buttonEl.classList.remove("btn-copied");
                    }, 2500);
                }
                if (typeof onSuccessToast === "function") {
                    onSuccessToast("Copione copiato negli appunti!");
                }
            })
            .catch(() => {
                alert("Non è stato possibile copiare automaticamente. Seleziona il testo nel riquadro e premi Ctrl+C.");
            });
    }

    /* ======================================================================
       4. INVIO EMAIL IN NUOVA FINESTRA + COPIA AUTOMATICA DI SICUREZZA
       ====================================================================== */
    function sendEmailToTeacher(scriptText, sectorLabel, onSentCallback) {
        if (!scriptText) return;

        const teacherEmail = DATA.config.teacherEmail;
        const institution = DATA.config.institution;

        const fullBodyText =
            `Ciao Elia,\n\n` +
            `ecco la traccia del mio copione per il Video CV:\n` +
            `Settore professionale (Zihlmann): ${sectorLabel}\n` +
            `----------------------------------------\n\n` +
            `${scriptText}\n\n` +
            `----------------------------------------\n` +
            `Generato con Video CV Builder – ${institution}`;

        /* Copia di sicurezza negli appunti (fondamentale per Webmail o testi lunghi) */
        writeTextSafe(fullBodyText).catch(() => {});

        const subject = encodeURIComponent("Copione Video CV - SEMO");
        let encodedBody = encodeURIComponent(fullBodyText);

        /* Protezione limite lunghezza URL mailto su Windows/Outlook (~1950 caratteri) */
        if (encodedBody.length > 1800) {
            const fallbackBody =
                `Ciao Elia,\n\n` +
                `Settore professionale (Zihlmann): ${sectorLabel}\n\n` +
                `Il mio copione è già stato copiato automaticamente negli appunti: premi Ctrl+V qui sotto per incollarlo completo!\n\n` +
                `----------------------------------------\n`;
            encodedBody = encodeURIComponent(fallbackBody);
        }

        const mailtoUrl = `mailto:${teacherEmail}?subject=${subject}&body=${encodedBody}`;

        const link = document.createElement("a");
        link.href = mailtoUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        if (typeof onSentCallback === "function") {
            onSentCallback();
        }
    }

    /* ======================================================================
       5. STAMPA PULITA (@media print)
       ====================================================================== */
    function printScript() {
        window.print();
    }

    /* Esposizione globale per js/app.js (compatibile file:/// + GitHub Pages) */
    window.VIDEOCV_EXPORT = {
        exportProjectFile,
        importProjectFile,
        copyToClipboard,
        sendEmailToTeacher,
        printScript
    };
})();