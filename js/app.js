/* ==========================================================================
   VIDEO CV BUILDER – MODULO LOGICA UI (js/app.js)
   Città dei mestieri della Svizzera italiana (CDMSI) – Edizione SEMO
   Richiede: js/data.js (VIDEOCV_DATA) e js/export.js (VIDEOCV_EXPORT)
   ========================================================================== */

(function () {
    "use strict";

    const DATA = window.VIDEOCV_DATA;
    const EXP = window.VIDEOCV_EXPORT;

    /* Stato interno dell'applicazione */
    let selectedMotivation = null;
    let selectedIdentity = null;
    let selectedExperiences = [];
    let currentWizardStep = 1;
    let isWizardMode = true;

    /* Stato Teleprompter & Dettatura */
    let prompterInterval = null;
    let activeRecognition = null;
    let activeMicButton = null;
    let saveIndicatorTimer = null;
    let toastTimer = null;

    /* Helper rapido per elementi DOM */
    const $ = (id) => document.getElementById(id);

    /* ======================================================================
       INIZIALIZZAZIONE
       ====================================================================== */
    function init() {
        populateSectors();
        populateConnectors();
        populateFixedStarters();
        populateChecklist();

        renderSingleChoice("motivation_list", DATA.questions.motivation, "mot");
        renderSingleChoice("identity_list", DATA.questions.identity, "id");
        renderMultiChoice("experience_list", DATA.questions.experience, "exp");

        bindEvents();
        loadTempSession();
        updateProgress();
    }

    /* ======================================================================
       POPOLAMENTO DINAMICO DA js/data.js
       ====================================================================== */
    function populateSectors() {
        const select = $("sectorSelect");
        select.innerHTML = "";
        DATA.sectors.forEach((sector) => {
            const opt = document.createElement("option");
            opt.value = sector.id;
            opt.textContent = sector.label;
            select.appendChild(opt);
        });
    }

    function populateConnectors() {
        fillSelect("conn_identity", DATA.connectors.identity);
        fillSelect("conn_experience", DATA.connectors.experience);
    }

    function fillSelect(selectId, items) {
        const select = $(selectId);
        select.innerHTML = "";
        items.forEach((item) => {
            const opt = document.createElement("option");
            opt.value = item.value;
            opt.textContent = item.label;
            select.appendChild(opt);
        });
    }

    function populateFixedStarters() {
        renderStarterChips("starters_intro", "fixed_intro", DATA.fixedStarters.intro);
        renderStarterChips("starters_future", "fixed_future", DATA.fixedStarters.future);
        renderStarterChips("starters_promise", "fixed_promise", DATA.fixedStarters.promise);
        renderStarterChips("starters_cta", "fixed_cta", DATA.fixedStarters.cta);
    }

    function renderStarterChips(containerId, targetTextareaId, starters) {
        const container = $(containerId);
        container.innerHTML = "";
        starters.forEach((item) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "starter-chip";
            btn.textContent = item.label;
            btn.dataset.starterTarget = targetTextareaId;
            btn.dataset.starterText = item.text;
            container.appendChild(btn);
        });
    }

    function populateChecklist() {
        const grid = $("checklistGrid");
        grid.innerHTML = "";
        DATA.checklist.forEach((text) => {
            const label = document.createElement("label");
            label.className = "checklist-item";

            const input = document.createElement("input");
            input.type = "checkbox";

            const span = document.createElement("span");
            span.textContent = text;

            label.appendChild(input);
            label.appendChild(span);
            grid.appendChild(label);
        });
    }

    /* ======================================================================
       RENDERING DOMANDE A SCELTA (PASSI 2, 3 E 4)
       ====================================================================== */
    function renderSingleChoice(containerId, items, prefix) {
        const container = $(containerId);
        container.innerHTML = "";

        items.forEach((item, idx) => {
            const card = document.createElement("div");
            card.id = `${prefix}_card_${idx}`;
            card.className = "question-option";
            card.addEventListener("click", () => selectSingleOption(prefix, idx, items.length, true));

            const head = document.createElement("div");
            head.className = "option-head";

            const indicator = document.createElement("div");
            indicator.className = "option-indicator radio";

            const qSpan = document.createElement("span");
            qSpan.className = "option-question";
            qSpan.textContent = item.q;

            head.appendChild(indicator);
            head.appendChild(qSpan);

            const body = buildOptionBody(`${prefix}_input_box_${idx}`, `${prefix}_textarea_${idx}`, item.starters, "Scrivi o detta qui la tua risposta...");

            card.appendChild(head);
            card.appendChild(body);
            container.appendChild(card);
        });
    }

    function renderMultiChoice(containerId, items, prefix) {
        const container = $(containerId);
        container.innerHTML = "";

        items.forEach((item, idx) => {
            const card = document.createElement("div");
            card.id = `${prefix}_card_${idx}`;
            card.className = "question-option";
            card.addEventListener("click", () => toggleMultiOption(prefix, idx, false));

            const head = document.createElement("div");
            head.className = "option-head";

            const indicator = document.createElement("div");
            indicator.className = "option-indicator checkbox";
            indicator.innerHTML = `<span id="${prefix}_check_${idx}" class="hidden" aria-hidden="true">✓</span>`;

            const textWrap = document.createElement("div");
            const badge = document.createElement("span");
            badge.className = "option-badge";
            badge.textContent = item.badge;

            const qDiv = document.createElement("div");
            qDiv.className = "option-question";
            qDiv.textContent = item.text;

            textWrap.appendChild(badge);
            textWrap.appendChild(qDiv);

            head.appendChild(indicator);
            head.appendChild(textWrap);

            const body = buildOptionBody(`${prefix}_input_box_${idx}`, `${prefix}_textarea_${idx}`, item.starters, "Racconta qui la tua esperienza...");

            card.appendChild(head);
            card.appendChild(body);
            container.appendChild(card);
        });
    }

    function buildOptionBody(boxId, textareaId, starters, placeholderText) {
        const body = document.createElement("div");
        body.id = boxId;
        body.className = "option-body hidden";
        body.addEventListener("click", (e) => e.stopPropagation());

        const micRow = document.createElement("div");
        micRow.className = "option-mic-row";

        const micBtn = document.createElement("button");
        micBtn.type = "button";
        micBtn.className = "btn btn-mic";
        micBtn.dataset.micTarget = textareaId;
        micBtn.title = "Detta la risposta con la voce";
        micBtn.innerHTML = "🎤 <span>Detta a voce</span>";
        micRow.appendChild(micBtn);

        const textarea = document.createElement("textarea");
        textarea.id = textareaId;
        textarea.rows = 3;
        textarea.className = "text-input";
        textarea.placeholder = placeholderText;
        textarea.addEventListener("input", saveAndProgress);

        const startersBlock = document.createElement("div");
        startersBlock.className = "starters-block";

        const label = document.createElement("span");
        label.className = "starters-label";
        label.textContent = "💡 Spunti dal tabellone SEMO (clicca per inserire):";

        const grid = document.createElement("div");
        grid.className = "starters-grid";
        starters.forEach((s) => {
            const chip = document.createElement("button");
            chip.type = "button";
            chip.className = "starter-chip";
            chip.textContent = `+ "${s}"`;
            chip.dataset.starterTarget = textareaId;
            chip.dataset.starterText = `${s} `;
            grid.appendChild(chip);
        });

        startersBlock.appendChild(label);
        startersBlock.appendChild(grid);

        body.appendChild(micRow);
        body.appendChild(textarea);
        body.appendChild(startersBlock);

        return body;
    }

    /* ======================================================================
       GESTIONE EVENTI CENTRALIZZATA
       ====================================================================== */
    function bindEvents() {
        /* Settore professionale Zihlmann */
        $("sectorSelect").addEventListener("change", updateSectorPlaceholder);

        /* Input fissi e parole-ponte */
        ["fixed_intro", "fixed_future", "fixed_promise", "fixed_cta"].forEach((id) => {
            $(id).addEventListener("input", saveAndProgress);
        });
        $("conn_identity").addEventListener("change", saveAndProgress);
        $("conn_experience").addEventListener("change", saveAndProgress);

        /* Navigazione Wizard (tab + pulsanti Avanti/Indietro) */
        document.querySelectorAll(".step-tab").forEach((tab) => {
            tab.addEventListener("click", () => goToStep(Number(tab.dataset.step)));
        });
        document.querySelectorAll(".btn-nav-step").forEach((btn) => {
            btn.addEventListener("click", () => goToStep(Number(btn.dataset.targetStep)));
        });

        /* Controlli header */
        $("btnViewMode").addEventListener("click", toggleViewMode);
        $("btnReset").addEventListener("click", resetForm);

        /* Salva / Carica su file (.json) */
        const handleSaveFile = () => {
            if (EXP) EXP.exportProjectFile(collectCurrentState(), showToast);
        };
        $("btnSaveTop").addEventListener("click", handleSaveFile);
        $("btnSaveBottom").addEventListener("click", handleSaveFile);
        $("btnOpenTop").addEventListener("click", () => $("importFileInput").click());
        $("importFileInput").addEventListener("change", (event) => {
            if (EXP) {
                EXP.importProjectFile(event, (loadedState) => {
                    applyStateToUI(loadedState);
                    persistTempSession(loadedState);
                    showToast("Bentornato! Tutte le tue risposte sono state ricaricate.");
                });
            }
        });

        /* Genera copione e azioni output */
        $("btnGenerate").addEventListener("click", generateFinalScript);
        $("finalScriptText").addEventListener("input", updateReadingTime);

        $("btnCopy").addEventListener("click", () => {
            if (EXP) EXP.copyToClipboard(getFinalScriptText(), $("btnCopy"), showToast);
        });
        $("btnEmail").addEventListener("click", () => {
            if (EXP) {
                EXP.sendEmailToTeacher(getFinalScriptText(), getSelectedSectorLabel(), () => {
                    $("emailConfirmNote").classList.remove("hidden");
                });
            }
        });
        $("btnPrint").addEventListener("click", () => {
            if (EXP) EXP.printScript();
        });

        /* Teleprompter */
        $("btnTeleprompter").addEventListener("click", openTeleprompter);
        $("btnClosePrompter").addEventListener("click", closeTeleprompter);
        $("prompterPlayBtn").addEventListener("click", togglePrompterScroll);

        /* Dettatura vocale e guida Windows+H */
        $("btnStopDictation").addEventListener("click", stopDictationManual);
        $("btnCloseDictationHelp").addEventListener("click", closeDictationHelp);

        /* Delega eventi per chip Starter Pack e pulsanti Microfono (anche dinamici) */
        document.addEventListener("click", (e) => {
            const chip = e.target.closest(".starter-chip");
            if (chip && chip.dataset.starterTarget) {
                insertStarter(chip.dataset.starterTarget, chip.dataset.starterText);
                return;
            }
            const micBtn = e.target.closest(".btn-mic");
            if (micBtn && micBtn.dataset.micTarget) {
                toggleDictation(micBtn.dataset.micTarget, micBtn);
            }
        });

        /* Scorciatoie tastiera (ESC chiude i modali, SPAZIO mette in pausa il Teleprompter) */
        document.addEventListener("keydown", (e) => {
            const prompterOpen = !$("teleprompterModal").classList.contains("hidden");
            const helpOpen = !$("dictationHelpModal").classList.contains("hidden");

            if (e.key === "Escape") {
                if (prompterOpen) closeTeleprompter();
                if (helpOpen) closeDictationHelp();
            } else if (e.code === "Space" && prompterOpen) {
                e.preventDefault();
                togglePrompterScroll();
            }
        });
    }

    /* ======================================================================
       INTERAZIONI WIZARD, SETTORI E SELEZIONI
       ====================================================================== */
    function updateSectorPlaceholder() {
        const selectedId = $("sectorSelect").value;
        const sector = DATA.sectors.find((s) => s.id === selectedId) || DATA.sectors[0];
        $("fixed_intro").placeholder = sector.placeholder;
        saveAndProgress();
    }

    function getSelectedSectorLabel() {
        const selectedId = $("sectorSelect").value;
        if (selectedId === "0") return "Non specificato";
        const sector = DATA.sectors.find((s) => s.id === selectedId);
        return sector ? `${sector.title} (${sector.desc})` : "Non specificato";
    }

    function goToStep(stepNum) {
        stopDictationManual();
        currentWizardStep = stepNum;
        if (!isWizardMode) return;

        for (let i = 1; i <= 5; i++) {
            const sec = $(`step_${i}`);
            const tab = document.querySelector(`.step-tab[data-step="${i}"]`);
            if (i === stepNum) {
                sec.classList.remove("hidden");
                if (tab) tab.classList.add("active");
            } else {
                sec.classList.add("hidden");
                if (tab) tab.classList.remove("active");
            }
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function toggleViewMode() {
        isWizardMode = !isWizardMode;
        const btn = $("btnViewMode");
        const nav = $("wizardNav");
        const controls = document.querySelectorAll(".wizard-controls");

        if (isWizardMode) {
            btn.textContent = "Vista Completa";
            nav.classList.remove("hidden");
            controls.forEach((c) => c.classList.remove("hidden"));
            goToStep(currentWizardStep);
        } else {
            btn.textContent = "Vista a Passi";
            nav.classList.add("hidden");
            controls.forEach((c) => c.classList.add("hidden"));
            for (let i = 1; i <= 5; i++) {
                $(`step_${i}`).classList.remove("hidden");
            }
        }
    }

    function selectSingleOption(prefix, selectedIdx, total, focusInput) {
        if (prefix === "mot") selectedMotivation = selectedIdx;
        if (prefix === "id") selectedIdentity = selectedIdx;

        for (let i = 0; i < total; i++) {
            const card = $(`${prefix}_card_${i}`);
            const box = $(`${prefix}_input_box_${i}`);
            if (i === selectedIdx) {
                card.classList.add("selected");
                box.classList.remove("hidden");
                if (focusInput) {
                    setTimeout(() => $(`${prefix}_textarea_${i}`).focus(), 40);
                }
            } else {
                card.classList.remove("selected");
                box.classList.add("hidden");
            }
        }
        saveAndProgress();
    }

    function toggleMultiOption(prefix, idx, forceSelect) {
        const pos = selectedExperiences.indexOf(idx);
        const card = $(`${prefix}_card_${idx}`);
        const check = $(`${prefix}_check_${idx}`);
        const box = $(`${prefix}_input_box_${idx}`);

        if (pos === -1 || forceSelect) {
            if (!forceSelect && selectedExperiences.length >= 2) {
                alert("Puoi scegliere al massimo 2 domande in questa sezione!");
                return;
            }
            if (pos === -1) selectedExperiences.push(idx);
            card.classList.add("selected");
            check.classList.remove("hidden");
            box.classList.remove("hidden");
            if (!forceSelect) {
                setTimeout(() => $(`${prefix}_textarea_${idx}`).focus(), 40);
            }
        } else {
            selectedExperiences.splice(pos, 1);
            card.classList.remove("selected");
            check.classList.add("hidden");
            box.classList.add("hidden");
        }
        saveAndProgress();
    }

    function insertStarter(textareaId, starterText) {
        const el = $(textareaId);
        if (!el) return;
        const current = el.value.trim();
        el.value = current ? `${current} ${starterText}` : starterText;
        el.focus();
        saveAndProgress();
    }

    /* ======================================================================
       DETTATURA VOCALE (WEB SPEECH API + GUIDA WINDOWS + H)
       ====================================================================== */
    function showDictationHelp(reasonText) {
        $("dictationHelpReason").textContent = reasonText;
        $("dictationHelpModal").classList.remove("hidden");
    }

    function closeDictationHelp() {
        $("dictationHelpModal").classList.add("hidden");
    }

    function stopDictationManual() {
        if (activeRecognition) {
            try { activeRecognition.stop(); } catch (e) { /* ignore */ }
        }
        resetMicUI();
    }

    function resetMicUI() {
        if (activeMicButton) {
            activeMicButton.classList.remove("recording-mic");
            activeMicButton.innerHTML = "🎤 <span>Detta a voce</span>";
            activeMicButton = null;
        }
        $("liveSpeechBanner").classList.add("hidden");
        activeRecognition = null;
    }

    function toggleDictation(textareaId, btnEl) {
        if (activeRecognition) {
            stopDictationManual();
            return;
        }

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            showDictationHelp("Questo browser (es. Firefox) non supporta il microfono diretto, ma puoi usare la dettatura di Windows!");
            $(textareaId).focus();
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.lang = "it-IT";
        recognition.continuous = true;
        recognition.interimResults = true;

        activeRecognition = recognition;
        activeMicButton = btnEl;

        const targetTextarea = $(textareaId);
        targetTextarea.focus();

        btnEl.classList.add("recording-mic");
        btnEl.innerHTML = "🛑 <span>Ferma voce</span>";

        const banner = $("liveSpeechBanner");
        const preview = $("liveSpeechPreview");
        banner.classList.remove("hidden");
        preview.textContent = "Parla ora nel microfono...";

        recognition.onresult = (event) => {
            let interim = "";
            let finalChunk = "";

            for (let i = event.resultIndex; i < event.results.length; i++) {
                const piece = event.results[i][0].transcript;
                if (event.results[i].isFinal) {
                    finalChunk += piece;
                } else {
                    interim += piece;
                }
            }

            if (interim.trim()) {
                preview.textContent = `"${interim.trim()}..."`;
            }

            if (finalChunk.trim()) {
                const clean = finalChunk.trim();
                const current = targetTextarea.value.trim();
                const needsCap = !current || /[.!?]$/.test(current);
                const formatted = needsCap ? clean.charAt(0).toUpperCase() + clean.slice(1) : clean;

                targetTextarea.value = current ? `${current} ${formatted}` : formatted;
                preview.textContent = `✓ Scritto: ${formatted}`;
                saveAndProgress();
            }
        };

        recognition.onerror = (event) => {
            const err = event.error;
            resetMicUI();
            if (err === "not-allowed" || err === "service-not-allowed" || err === "network") {
                showDictationHelp("Il microfono del browser non è disponibile su questa postazione. Usa subito il trucco di Windows qui sotto!");
            }
        };

        recognition.onend = () => resetMicUI();

        try {
            recognition.start();
        } catch (e) {
            resetMicUI();
            showDictationHelp("Impossibile avviare il microfono dal browser. Usa la scorciatoia di Windows qui sotto!");
        }
    }

    /* ======================================================================
       STATO, PROGRESSO E SESSIONE TEMPORANEA (CON EXPORT SU FILE PER KIOSK)
       ====================================================================== */
    function collectCurrentState() {
        return {
            version: "3.0-CDMSI-Zihlmann",
            savedAt: new Date().toISOString(),
            currentWizardStep,
            sector: $("sectorSelect").value,
            fixed_intro: $("fixed_intro").value,
            fixed_future: $("fixed_future").value,
            fixed_promise: $("fixed_promise").value,
            fixed_cta: $("fixed_cta").value,
            conn_identity: $("conn_identity").value,
            conn_experience: $("conn_experience").value,
            selectedMotivation,
            selectedIdentity,
            selectedExperiences: [...selectedExperiences],
            motAnswers: DATA.questions.motivation.map((_, i) => $(`mot_textarea_${i}`)?.value || ""),
            idAnswers: DATA.questions.identity.map((_, i) => $(`id_textarea_${i}`)?.value || ""),
            expAnswers: DATA.questions.experience.map((_, i) => $(`exp_textarea_${i}`)?.value || "")
        };
    }

    function applyStateToUI(state) {
        selectedMotivation = null;
        selectedIdentity = null;
        selectedExperiences = [];

        renderSingleChoice("motivation_list", DATA.questions.motivation, "mot");
        renderSingleChoice("identity_list", DATA.questions.identity, "id");
        renderMultiChoice("experience_list", DATA.questions.experience, "exp");

        /* Imposta settore (fallback a "0" se file di una vecchia versione Swissdoc) */
        const sectorExists = DATA.sectors.some((s) => s.id === String(state.sector));
        $("sectorSelect").value = sectorExists ? String(state.sector) : "0";
        const currentSector = DATA.sectors.find((s) => s.id === $("sectorSelect").value) || DATA.sectors[0];
        $("fixed_intro").placeholder = currentSector.placeholder;

        $("fixed_intro").value = state.fixed_intro || "";
        $("fixed_future").value = state.fixed_future || "";
        $("fixed_promise").value = state.fixed_promise || "";
        $("fixed_cta").value = state.fixed_cta || "";
        $("conn_identity").value = state.conn_identity || "";
        $("conn_experience").value = state.conn_experience || "";

        if (Array.isArray(state.motAnswers)) {
            state.motAnswers.forEach((val, i) => {
                const el = $(`mot_textarea_${i}`);
                if (el) el.value = val;
            });
        }
        if (Array.isArray(state.idAnswers)) {
            state.idAnswers.forEach((val, i) => {
                const el = $(`id_textarea_${i}`);
                if (el) el.value = val;
            });
        }
        if (Array.isArray(state.expAnswers)) {
            state.expAnswers.forEach((val, i) => {
                const el = $(`exp_textarea_${i}`);
                if (el) el.value = val;
            });
        }

        if (state.selectedMotivation !== null && state.selectedMotivation !== undefined) {
            selectSingleOption("mot", state.selectedMotivation, DATA.questions.motivation.length, false);
        }
        if (state.selectedIdentity !== null && state.selectedIdentity !== undefined) {
            selectSingleOption("id", state.selectedIdentity, DATA.questions.identity.length, false);
        }
        if (Array.isArray(state.selectedExperiences)) {
            state.selectedExperiences.forEach((idx) => toggleMultiOption("exp", idx, true));
        }

        if (state.currentWizardStep && isWizardMode) {
            goToStep(state.currentWizardStep);
        }
        updateProgress();
    }

    function persistTempSession(stateObj) {
        try {
            localStorage.setItem(DATA.config.storageKey, JSON.stringify(stateObj));
        } catch (e) {
            /* Storage disabilitato su browser kiosk: nessun blocco */
        }
    }

    function loadTempSession() {
        try {
            const raw = localStorage.getItem(DATA.config.storageKey);
            if (!raw) return;
            applyStateToUI(JSON.parse(raw));
        } catch (e) {
            /* Ignora errori di parsing o restrizioni storage */
        }
    }

    function saveAndProgress() {
        updateProgress();
        persistTempSession(collectCurrentState());

        const ind = $("saveIndicator");
        if (ind) {
            ind.classList.add("visible");
            clearTimeout(saveIndicatorTimer);
            saveIndicatorTimer = setTimeout(() => ind.classList.remove("visible"), 1500);
        }
    }

    function updateProgress() {
        let completed = 0;
        const totalRequired = 7;

        if ($("fixed_intro").value.trim().length > 5) completed++;
        if (selectedMotivation !== null && $(`mot_textarea_${selectedMotivation}`)?.value.trim().length > 5) completed++;
        if (selectedIdentity !== null && $(`id_textarea_${selectedIdentity}`)?.value.trim().length > 5) completed++;

        const expFilled = selectedExperiences.some(
            (idx) => $(`exp_textarea_${idx}`)?.value.trim().length > 5
        );
        if (expFilled) completed++;

        if ($("fixed_future").value.trim().length > 5) completed++;
        if ($("fixed_promise").value.trim().length > 5) completed++;
        if ($("fixed_cta").value.trim().length > 5) completed++;

        const pct = Math.round((completed / totalRequired) * 100);
        $("progressBar").style.width = `${pct}%`;
    }

    /* ======================================================================
       GENERAZIONE COPIONE E TACHIMETRO DURATA (FINO A 3 MINUTI)
       ====================================================================== */
    function generateFinalScript() {
        stopDictationManual();

        const errors = [];
        const intro = $("fixed_intro").value.trim();
        const future = $("fixed_future").value.trim();
        const promise = $("fixed_promise").value.trim();
        const cta = $("fixed_cta").value.trim();

        if (!intro) errors.push("Passo 1: Presentazione iniziale mancante.");

        let motText = "";
        if (selectedMotivation === null) {
            errors.push("Passo 2: Scegli una domanda sulla tua motivazione.");
        } else {
            motText = $(`mot_textarea_${selectedMotivation}`).value.trim();
            if (!motText) errors.push("Passo 2: Scrivi la risposta alla domanda sulla motivazione.");
        }

        let idText = "";
        if (selectedIdentity === null) {
            errors.push("Passo 3: Scegli una domanda sul tuo carattere.");
        } else {
            idText = $(`id_textarea_${selectedIdentity}`).value.trim();
            if (!idText) errors.push("Passo 3: Scrivi la risposta alla domanda sul carattere.");
        }

        const expTexts = [];
        if (selectedExperiences.length === 0) {
            errors.push("Passo 4: Scegli almeno 1 domanda sulle tue esperienze o passioni.");
        } else {
            selectedExperiences.forEach((idx) => {
                const text = $(`exp_textarea_${idx}`).value.trim();
                if (text) expTexts.push(text);
            });
            if (expTexts.length === 0) {
                errors.push("Passo 4: Scrivi la risposta alle domande sulle esperienze selezionate.");
            }
        }

        if (!future) errors.push("Passo 5: Racconta come ti vedi nel futuro.");
        if (!promise) errors.push("Passo 5: Spiega perché l'azienda dovrebbe scegliere te.");
        if (!cta) errors.push("Passo 5: Scrivi il saluto finale con la richiesta di colloquio/stage.");

        const alertBox = $("validationAlert");
        const alertList = $("validationList");

        if (errors.length > 0) {
            alertList.innerHTML = "";
            errors.forEach((msg) => {
                const li = document.createElement("li");
                li.textContent = msg;
                alertList.appendChild(li);
            });
            alertBox.classList.remove("hidden");
            alertBox.scrollIntoView({ behavior: "smooth", block: "center" });
            return;
        }

        alertBox.classList.add("hidden");

        /* Applicazione opzionale parole-ponte */
        const connId = $("conn_identity").value;
        const connExp = $("conn_experience").value;

        const formattedId = connId
            ? connId + idText.charAt(0).toLowerCase() + idText.slice(1)
            : idText;

        if (connExp && expTexts.length > 0) {
            expTexts[0] = connExp + expTexts[0].charAt(0).toLowerCase() + expTexts[0].slice(1);
        }

        const scriptParts = [intro, motText, formattedId, ...expTexts, future, promise, cta];
        $("finalScriptText").innerText = scriptParts.join("\n\n");

        /* Aggiorna settore in intestazione di stampa */
        const sectorId = $("sectorSelect").value;
        $("printSectorLabel").textContent = sectorId !== "0" ? `Settore: ${getSelectedSectorLabel()}` : "";

        $("emailConfirmNote").classList.add("hidden");
        updateReadingTime();

        const outContainer = $("scriptOutputContainer");
        outContainer.classList.remove("hidden");
        outContainer.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function getFinalScriptText() {
        return $("finalScriptText").innerText.trim();
    }

    function formatTime(totalSeconds) {
        if (totalSeconds < 60) return `${totalSeconds} sec`;
        const mins = Math.floor(totalSeconds / 60);
        const secs = totalSeconds % 60;
        return secs > 0 ? `${mins} min ${secs} sec` : `${mins} min`;
    }

    function updateReadingTime() {
        const text = getFinalScriptText();
        const words = text ? text.split(/\s+/).length : 0;
        const seconds = Math.max(5, Math.round((words / DATA.config.readingWpm) * 60));
        const timeLabel = formatTime(seconds);
        const badge = $("readingTimeBadge");

        if (seconds < DATA.config.minIdealSeconds) {
            badge.textContent = `⏱️ ~${timeLabel} (${words} parole) • Un po' corto! Prova ad aggiungere qualche dettaglio o esempio in più.`;
            badge.className = "pill pill-warning";
        } else if (seconds <= DATA.config.maxIdealSeconds) {
            badge.textContent = `⏱️ ~${timeLabel} (${words} parole) • Lunghezza ottima per il Video CV! Ben fatto!`;
            badge.className = "pill pill-success";
        } else {
            badge.textContent = `⏱️ ~${timeLabel} (${words} parole) • Molto ricco e completo! Ricorda solo di mantenere un buon ritmo mentre parli.`;
            badge.className = "pill pill-info";
        }
    }

    /* ======================================================================
       TELEPROMPTER (GOBBO ELETTRONICO)
       ====================================================================== */
    function openTeleprompter() {
        $("prompterText").innerText = getFinalScriptText();
        $("teleprompterModal").classList.remove("hidden");
        $("prompterViewport").scrollTop = 0;
    }

    function closeTeleprompter() {
        stopPrompterScroll();
        $("teleprompterModal").classList.add("hidden");
    }

    function togglePrompterScroll() {
        const btn = $("prompterPlayBtn");
        if (prompterInterval) {
            stopPrompterScroll();
        } else {
            btn.textContent = "⏸ Pausa";
            btn.className = "btn btn-teleprompter btn-sm";
            prompterInterval = setInterval(() => {
                const vp = $("prompterViewport");
                const speed = parseInt($("prompterSpeed").value, 10) || 2;
                vp.scrollTop += speed;
            }, 45);
        }
    }

    function stopPrompterScroll() {
        if (prompterInterval) {
            clearInterval(prompterInterval);
            prompterInterval = null;
        }
        const btn = $("prompterPlayBtn");
        btn.textContent = "▶ Avvia Scorrimento";
        btn.className = "btn btn-success btn-sm";
    }

    /* ======================================================================
       TOAST DI FEEDBACK & RESET COMPLETO
       ====================================================================== */
    function showToast(message) {
        const toast = $("fileToast");
        $("fileToastText").textContent = message;
        toast.classList.remove("hidden");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.add("hidden"), 4000);
    }

    function resetForm() {
        if (!confirm("Vuoi davvero cancellare tutte le risposte e ricominciare da capo?")) return;

        stopDictationManual();
        try {
            localStorage.removeItem(DATA.config.storageKey);
        } catch (e) { /* ignore */ }

        $("sectorSelect").value = "0";
        $("fixed_intro").placeholder = DATA.sectors[0].placeholder;
        $("fixed_intro").value = "";
        $("fixed_future").value = "";
        $("fixed_promise").value = "";
        $("fixed_cta").value = "";
        $("conn_identity").value = "";
        $("conn_experience").value = "";

        selectedMotivation = null;
        selectedIdentity = null;
        selectedExperiences = [];

        renderSingleChoice("motivation_list", DATA.questions.motivation, "mot");
        renderSingleChoice("identity_list", DATA.questions.identity, "id");
        renderMultiChoice("experience_list", DATA.questions.experience, "exp");

        $("scriptOutputContainer").classList.add("hidden");
        $("validationAlert").classList.add("hidden");
        $("emailConfirmNote").classList.add("hidden");

        updateProgress();
        goToStep(1);
    }

    /* Avvio applicazione al caricamento del DOM */
    document.addEventListener("DOMContentLoaded", init);
})();