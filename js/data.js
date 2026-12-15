/* ==========================================================================
   VIDEO CV BUILDER - MODULO DATI (js/data.js)
   Città dei mestieri della Svizzera italiana (CDMSI) - Edizione SEMO
   Nota: Nessun "export" ES6 per garantire piena compatibilità sia su
   GitHub Pages sia con doppio clic locale (file:///) su PC Kiosk.
   ========================================================================== */

window.VIDEOCV_DATA = {
    config: {
        appTitle: "Video CV Builder",
        edition: "Edizione SEMO",
        institution: "Città dei mestieri della Svizzera italiana",
        logoPath: "assets/CM_logo-uff_vuoto.png",
        teacherName: "Elia Sgroi",
        teacherEmail: "elia.sgroi@edu.ti.ch",
        credits: "Ideato da Elia Sgroi con Gemini",
        storageKey: "semo_videocv_state_v3",
        readingWpm: 130,
        minIdealSeconds: 45,
        maxIdealSeconds: 180 // Fino a 3 minuti in zona verde
    },

    /* 22 Settori Professionali di Zihlmann + esempi personalizzati per il Passo 1 */
    sectors: [
        {
            id: "0",
            title: "Nessun settore selezionato",
            desc: "",
            label: "-- Scegli il tuo settore professionale (Zihlmann) --",
            placeholder: "Es: Buongiorno! Mi chiamo Marco, ho 16 anni e vivo a Bellinzona. Con questo video mi candido per un posto di apprendistato come..."
        },
        {
            id: "1",
            title: "1. Natura",
            desc: "Giardinaggio, agricoltura, selvicoltura, cura degli animali e ambiente.",
            label: "1. Natura — Giardinaggio, agricoltura, selvicoltura, cura degli animali e ambiente",
            placeholder: "Es: Ciao! Mi chiamo Luca, ho 16 anni e vivo a Locarno. Amo lavorare all'aria aperta e mi candido per un apprendistato come Giardiniere paesaggista o Selvicoltore..."
        },
        {
            id: "2",
            title: "2. Alimentazione",
            desc: "Panetteria, pasticceria, macelleria e tecnologia alimentare.",
            label: "2. Alimentazione — Panetteria, pasticceria, macelleria e tecnologia alimentare",
            placeholder: "Es: Buongiorno! Mi chiamo Matteo, ho 16 anni e abito a Bellinzona. Mi appassiona trasformare gli ingredienti con cura e mi candido come apprendista Panettiere-pasticciere..."
        },
        {
            id: "3",
            title: "3. Ristorazione e ramo alberghiero",
            desc: "Cucina, servizio, gestione alberghiera ed economia domestica.",
            label: "3. Ristorazione e ramo alberghiero — Cucina, servizio, gestione alberghiera ed economia domestica",
            placeholder: "Es: Ciao! Mi chiamo Sofia, ho 16 anni e vivo a Lugano. Amo il lavoro dinamico di squadra e mi candido per un apprendistato come Cuoca o Impiegata di ristorazione..."
        },
        {
            id: "4",
            title: "4. Tessili e moda",
            desc: "Creazione, confezione, cura dei tessuti e lavorazione della pelle.",
            label: "4. Tessili e moda — Creazione, confezione, cura dei tessuti e lavorazione della pelle",
            placeholder: "Es: Buongiorno! Mi chiamo Chiara, ho 16 anni e vivo a Mendrisio. Ho grande attenzione per i dettagli e mi candido come apprendista Creatrice d'abbigliamento..."
        },
        {
            id: "5",
            title: "5. Estetica e sport",
            desc: "Parrucchieri, estetica, benessere e attività sportive.",
            label: "5. Estetica e sport — Parrucchieri, estetica, benessere e attività sportive",
            placeholder: "Es: Ciao! Mi chiamo Elena, ho 16 anni e abito a Chiasso. Mi piace prendermi cura delle persone e mi candido come apprendista Parrucchiera o Estetista..."
        },
        {
            id: "6",
            title: "6. Arte, design e artigianato",
            desc: "Grafica, comunicazione visiva, arti applicate e costruzione di strumenti musicali.",
            label: "6. Arte, design e artigianato — Grafica, comunicazione visiva, arti applicate e costruzione di strumenti musicali",
            placeholder: "Es: Buongiorno! Mi chiamo Christian, ho 16 anni e vivo a Locarno. Sono una persona creativa e mi candido per un apprendistato come Grafico o Decoratore..."
        },
        {
            id: "7",
            title: "7. Stampa",
            desc: "Prestampa, stampa e tecnologie grafiche.",
            label: "7. Stampa — Prestampa, stampa e tecnologie grafiche",
            placeholder: "Es: Ciao! Mi chiamo Davide, ho 16 anni e vivo a Bellinzona. Mi interessano la precisione e le tecnologie grafiche e mi candido come apprendista Tecnologo di stampa..."
        },
        {
            id: "8",
            title: "8. Edilizia",
            desc: "Muratura, pittura, gessatura, pavimentazione e genio civile.",
            label: "8. Edilizia — Muratura, pittura, gessatura, pavimentazione e genio civile",
            placeholder: "Es: Buongiorno! Mi chiamo Samuele, ho 16 anni e vivo a Biasca. Non mi spaventa il lavoro fisico e mi candido per un apprendistato come Muratore o Pittore..."
        },
        {
            id: "9",
            title: "9. Tecnica della costruzione",
            desc: "Impianti sanitari, riscaldamento, ventilazione e lattoneria.",
            label: "9. Tecnica della costruzione — Impianti sanitari, riscaldamento, ventilazione e lattoneria",
            placeholder: "Es: Ciao! Mi chiamo Andrea, ho 16 anni e abito a Giubiasco. Mi piace risolvere problemi pratici sugli impianti e mi candido come Installatore sanitario o di riscaldamento..."
        },
        {
            id: "10",
            title: "10. Legno e arredamento d'interni",
            desc: "Falegnameria, carpenteria e tappezzeria d'interni.",
            label: "10. Legno e arredamento d'interni — Falegnameria, carpenteria e tappezzeria d'interni",
            placeholder: "Es: Buongiorno! Mi chiamo Noah, ho 16 anni e vivo in Valle di Blenio. Mi piace costruire con le mie mani e mi candido per un apprendistato come Falegname o Carpentiere..."
        },
        {
            id: "11",
            title: "11. Veicoli",
            desc: "Meccatronica d'automobili, carrozzeria e manutenzione di mezzi di trasporto.",
            label: "11. Veicoli — Meccatronica d'automobili, carrozzeria e manutenzione di mezzi di trasporto",
            placeholder: "Es: Ciao! Mi chiamo Alex, ho 16 anni e vivo a Bellinzona. Sono appassionato di motori e mi candido come apprendista Meccatronico d'automobili o Carrozziere..."
        },
        {
            id: "12",
            title: "12. Elettrotecnica",
            desc: "Installazioni elettriche, elettronica e automazione.",
            label: "12. Elettrotecnica — Installazioni elettriche, elettronica e automazione",
            placeholder: "Es: Buongiorno! Mi chiamo Lorenzo, ho 16 anni e abito a Lugano. Sono preciso e incuriosito dai circuiti, per questo mi candido come Installatore elettricista..."
        },
        {
            id: "13",
            title: "13. Metallo e macchine",
            desc: "Polimeccanica, metalcostruzione, meccanica di produzione e orologeria.",
            label: "13. Metallo e macchine — Polimeccanica, metalcostruzione, meccanica di produzione e orologeria",
            placeholder: "Es: Ciao! Mi chiamo Gabriele, ho 16 anni e vivo a Mendrisio. Amo la meccanica di precisione e mi candido per un apprendistato come Polimeccanico o Metalcostruttore..."
        },
        {
            id: "14",
            title: "14. Chimica e fisica",
            desc: "Laboratori chimici, biologici, fisici e farmaceutici.",
            label: "14. Chimica e fisica — Laboratori chimici, biologici, fisici e farmaceutici",
            placeholder: "Es: Buongiorno! Mi chiamo Martina, ho 16 anni e vivo a Bellinzona. Sono metodica e curiosa e mi candido per un apprendistato come Laboratorista in chimica o biologia..."
        },
        {
            id: "15",
            title: "15. Progettazione e costruzione",
            desc: "Disegno tecnico, architettura, ingegneria e geomatica.",
            label: "15. Progettazione e costruzione — Disegno tecnico, architettura, ingegneria e geomatica",
            placeholder: "Es: Ciao! Mi chiamo Simone, ho 16 anni e abito a Locarno. Mi piace il disegno tecnico e progettare spazi, per questo mi candido come Disegnatore indirizzo architettura..."
        },
        {
            id: "16",
            title: "16. Vendita",
            desc: "Commercio al dettaglio, consulenza alla clientela e gestione negozi.",
            label: "16. Vendita — Commercio al dettaglio, consulenza alla clientela e gestione negozi",
            placeholder: "Es: Buongiorno! Mi chiamo Sara, ho 16 anni e vivo a Lugano. Sono solare e mi piace aiutare i clienti, per questo mi candido come Impiegata del commercio al dettaglio..."
        },
        {
            id: "17",
            title: "17. Economia e amministrazione",
            desc: "Impiego di commercio, banche, assicurazioni, fiduciaria, marketing e risorse umane.",
            label: "17. Economia e amministrazione — Impiego di commercio, banche, assicurazioni, fiduciaria, marketing e risorse umane",
            placeholder: "Es: Ciao! Mi chiamo Alessia, ho 16 anni e abito a Bellinzona. Sono organizzata e precisa e mi candido per un posto di apprendistato come Impiegata di commercio..."
        },
        {
            id: "18",
            title: "18. Trasporti e logistica",
            desc: "Magazzinaggio, spedizioni, trasporti pubblici/merci e sicurezza.",
            label: "18. Trasporti e logistica — Magazzinaggio, spedizioni, trasporti pubblici/merci e sicurezza",
            placeholder: "Es: Buongiorno! Mi chiamo Kevin, ho 16 anni e vivo a Chiasso. Sono affidabile e mi piace mantenere ordine ed efficienza, per questo mi candido come Impiegato in logistica..."
        },
        {
            id: "19",
            title: "19. Informatica",
            desc: "Sviluppo software, sistemistica, mediamatica e informatica di gestione.",
            label: "19. Informatica — Sviluppo software, sistemistica, mediamatica e informatica di gestione",
            placeholder: "Es: Ciao! Mi chiamo Daniele, ho 16 anni e vivo a Lugano. Mi appassiona risolvere problemi tecnologici e mi candido come apprendista Informatico o Mediamatico..."
        },
        {
            id: "20",
            title: "20. Cultura",
            desc: "Media, giornalismo, comunicazione, musica, teatro e biblioteconomia.",
            label: "20. Cultura — Media, giornalismo, comunicazione, musica, teatro e biblioteconomia",
            placeholder: "Es: Buongiorno! Mi chiamo Noemi, ho 16 anni e abito a Locarno. Mi piace comunicare e raccontare storie, per questo mi candido per un apprendistato nel settore Media e Cultura..."
        },
        {
            id: "21",
            title: "21. Sanità",
            desc: "Cure infermieristiche, medicina, terapia, farmacia e assistenza dentale.",
            label: "21. Sanità — Cure infermieristiche, medicina, terapia, farmacia e assistenza dentale",
            placeholder: "Es: Ciao! Mi chiamo Giulia, ho 16 anni e vivo a Bellinzona. Sono empatica e attenta alle persone, e mi candido come Operatrice sociosanitaria (OSS) o Assistente di studio medico..."
        },
        {
            id: "22",
            title: "22. Formazione e sociale",
            desc: "Insegnamento, educazione dell'infanzia, lavoro sociale e consulenza.",
            label: "22. Formazione e sociale — Insegnamento, educazione dell'infanzia, lavoro sociale e consulenza",
            placeholder: "Es: Buongiorno! Mi chiamo Giorgia, ho 16 anni e abito a Lugano. Mi piace lavorare a contatto con bambini e persone, per questo mi candido come Operatrice socioassistenziale..."
        }
    ],

    /* Starter Pack per i blocchi fissi (Passo 1 e Passo 5 - dal tabellone SEMO) */
    fixedStarters: {
        intro: [
            { label: '+ "Ciao! Mi chiamo..."', text: "Ciao! Mi chiamo ..., ho ... anni e mi candido come apprendista ... " },
            { label: '+ "Un oggetto che mi rappresenta è..."', text: "Un oggetto che mi rappresenta è ... perché ... " },
            { label: '+ "Come disse una volta..."', text: "Come disse una volta ..., io credo che ... " }
        ],
        future: [
            { label: '+ "Dopo l\'apprendistato il mio obiettivo è..."', text: "Dopo l'apprendistato il mio obiettivo è ... " },
            { label: '+ "Tra 4 o 5 anni mi vedo..."', text: "Tra 4 o 5 anni mi vedo ... " }
        ],
        promise: [
            { label: '+ "Sceglietemi perché il mio punto forte è..."', text: "Sceglietemi perché il mio punto forte è ... " },
            { label: '+ "La mia promessa per la vostra azienda è..."', text: "La mia promessa per la vostra azienda è ... " }
        ],
        cta: [
            { label: '+ "Vi ringrazio! Sarei felice di fare uno stage..."', text: "Vi ringrazio per l'attenzione! Sarei felice di fare uno stage di prova o un colloquio. Mi trovate ai miei contatti! " },
            { label: '+ "Grazie per il tuo interesse e a presto!"', text: "Grazie per il tuo interesse e a presto! " }
        ]
    },

    /* Parole-ponte per legare i paragrafi tra i blocchi */
    connectors: {
        identity: [
            { value: "", label: "(Nessuna parola-ponte)" },
            { value: "Parlando del mio carattere, ", label: "Parlando del mio carattere, ..." },
            { value: "Per farmi conoscere meglio come persona, ", label: "Per farmi conoscere meglio come persona, ..." },
            { value: "Dal punto di vista personale, ", label: "Dal punto di vista personale, ..." }
        ],
        experience: [
            { value: "", label: "(Nessuna parola-ponte)" },
            { value: "Nella pratica, ", label: "Nella pratica, ..." },
            { value: "Fuori dalla scuola, ", label: "Fuori dalla scuola, ..." },
            { value: "Inoltre, grazie alle mie esperienze, ", label: "Inoltre, grazie alle mie esperienze, ..." }
        ]
    },

    /* Domande a scelta (Passi 2, 3 e 4) + Spunti dal tabellone SEMO */
    questions: {
        motivation: [
            {
                q: "Qual è stato il momento o il percorso che ti ha fatto scegliere questa professione?",
                starters: [
                    "Ho scelto questa professione perché...",
                    "Dopo aver valutato diverse professioni, ho capito che...",
                    "Questa passione è nata come un hobby quando..."
                ]
            },
            {
                q: "Cosa ti affascina di più di questo mestiere e cosa non vedi l'ora di imparare?",
                starters: [
                    "Quello che mi affascina di più di questo lavoro è...",
                    "La cosa che mi piacerebbe di più imparare è...",
                    "Nel mio primo giorno di lavoro non vedo l'ora di..."
                ]
            },
            {
                q: "Perché hai una forte spinta a imparare lavorando sul campo, invece di stare solo sui banchi di scuola?",
                starters: [
                    "Preferisco imparare sul campo perché...",
                    "Lavorando nella pratica riesco a dare il meglio perché...",
                    "Vedere il risultato concreto del mio lavoro mi dà..."
                ]
            },
            {
                q: "C'è qualcuno che conosci o che hai visto lavorare che ti ha ispirato a scegliere questa strada?",
                starters: [
                    "A ispirarmi nella scelta di questo mestiere è stato...",
                    "Guardando lavorare i professionisti di questo settore, ammiro...",
                    "Fin da piccolo osservavo..."
                ]
            },
            {
                q: "Quali passi concreti hai già fatto per avvicinarti a questa professione?",
                starters: [
                    "Per scegliere questa professione ho fatto diversi passi, tra cui...",
                    "Mi sono informato molto e ho scoperto che...",
                    "Provare da vicino questo settore mi ha confermato che..."
                ]
            }
        ],
        identity: [
            {
                q: "Quali sono i tuoi punti forti e cosa ti riesce meglio fare?",
                starters: [
                    "I miei punti forti sono...",
                    "Quello che so fare meglio è...",
                    "Chi mi conosce bene dice che sono una persona..."
                ]
            },
            {
                q: "Cosa dicono di te i tuoi amici o le persone che ti stanno vicine?",
                starters: [
                    "Le persone e gli amici dicono di me che...",
                    "I miei amici mi chiedono sempre aiuto quando c'è da...",
                    "Della mia compagnia adoro il fatto che il mio ruolo è..."
                ]
            },
            {
                q: "Hai vissuto una formazione interrotta o un cambio di strada? Cosa ti ha insegnato quell'esperienza?",
                starters: [
                    "Ho scelto di cambiare strada perché ho capito che...",
                    "Da una formazione interrotta ho imparato che...",
                    "Superare un momento difficile a scuola mi ha reso più..."
                ]
            },
            {
                q: "Racconta un episodio concreto che ti ha insegnato qualcosa di importante.",
                starters: [
                    "Un episodio che mi ha insegnato molto è stato quando...",
                    "Una volta mi è capitato di dover risolvere...",
                    "Da un errore commesso in passato ho acquisito la consapevolezza che..."
                ]
            },
            {
                q: "Qual è una cosa che prima pensavi fosse difficilissima e ora invece fai con sicurezza?",
                starters: [
                    "Una cosa che ho imparato con l'impegno è...",
                    "All'inizio facevo fatica a ..., ma provando e riprovando ora...",
                    "La sfida più bella che ho affrontato è stata..."
                ]
            }
        ],
        experience: [
            {
                badge: "Stage svolti (9.0)",
                text: "Hai già fatto uno stage di orientamento? Cosa ti è piaciuto, cosa hai imparato o quali strumenti hai usato?",
                starters: [
                    "Durante il mio stage come ..., il momento migliore è stato...",
                    "In stage ho imparato a utilizzare strumenti come...",
                    "Quello che mi è piaciuto di più del mio stage è stato..."
                ]
            },
            {
                badge: "Esperienze & Lavoretti (10.0)",
                text: "Hai fatto altre esperienze pratiche, piccoli lavoretti o volontariato? Quali sfide hai affrontato?",
                starters: [
                    "Un'esperienza lavorativa che ricordo volentieri è...",
                    "Fare piccoli lavoretti mi ha insegnato...",
                    "Sul lavoro ho affrontato la sfida di..."
                ]
            },
            {
                badge: "Sport & Gruppi (13.0 / 15.0)",
                text: "Pratichi uno sport o frequenti un gruppo (es. scout, musica, associazioni)? Cosa hai imparato?",
                starters: [
                    "Lo sport che pratico mi ha insegnato...",
                    "Frequentando gli scout / il mio gruppo ho imparato...",
                    "Allenarmi con costanza mi aiuta anche sul lavoro perché..."
                ]
            },
            {
                badge: "Manualità & Creatività (15.0)",
                text: "Nel tempo libero ti piace creare, disegnare, cucinare o aggiustare cose?",
                starters: [
                    "Aggiustare cose e capire come funzionano mi appassiona, ad esempio...",
                    "Nel tempo libero mi piace creare...",
                    "Costruire o riparare con le mie mani mi dà soddisfazione perché..."
                ]
            },
            {
                badge: "Tempo Libero & Gaming (16.0)",
                text: "Come ti piace occupare il tempo libero (tecnologia, gaming, letture, passioni) e quali abilità ti dà?",
                starters: [
                    "Il tempo libero mi piace occuparlo...",
                    "La mia passione per l'informatica / i videogiochi mi ha insegnato...",
                    "Un libro, un film o un personaggio che mi ispira è..."
                ]
            },
            {
                badge: "Lingue & Soggiorni (6.0)",
                text: "Conosci altre lingue o hai fatto vacanze/esperienze fuori dal Ticino dove le hai usate?",
                starters: [
                    "Oltre all'italiano parlo anche ..., e l'ho utilizzato quando...",
                    "Un episodio in cui ho usato le lingue è stato...",
                    "Conoscere più lingue per me è un vantaggio perché..."
                ]
            }
        ]
    },

    /* Checklist del Regista (Schermo e Stampa) */
    checklist: [
        "💡 Ho la luce di fronte a me (non dietro!)",
        "📱 Telefono o webcam fermi all'altezza degli occhi",
        "🤫 C'è silenzio intorno a me",
        "👕 Abbigliamento curato e adatto al lavoro"
    ]
};