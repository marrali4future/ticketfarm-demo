/* Catalogo dei mestieri di Ticket Farm: categorie, settori con i mestieri di base, icone e campi del ticket.
   Usato dal server (require) e da app e console (window.TF_MESTIERI). Le scelte dell'azienda (settore,
   mestieri attivi, modifiche, mestieri nuovi) stanno nella configurazione, non qui.
   Campo: { id, nome, tipo: testo | testolungo | numero | data | sino | scelta, opzioni?, obbl?, cliente? (lo vede il cliente) } */
(function (root) {
  const ICONE = {
    chiave: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3.6 17.2a1.6 1.6 0 0 0 2.3 2.3l5.7-5.7a4 4 0 0 0 5.2-5.4l-2.4 2.4-2.1-.6-.6-2.1z"/>',
    casa: '<path d="M3 21h18M5 21V10l7-5 7 5v11"/><path d="M9 21v-6h6v6"/>',
    fulmine: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    goccia: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
    fiocco: '<path d="M12 2v20M4 7l16 10M20 7 4 17"/><path d="m9 3 3 3 3-3M9 21l3-3 3 3"/>',
    ascensore: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="m9 8 3-3 3 3M9 16l3 3 3-3"/>',
    fiamma: '<path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-3 2-4 2-7 1.5 1 2 2 2 3 1-2 1-5 1-7z"/>',
    provetta: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/><path d="M7.5 15h9"/>',
    battito: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
    righello: '<path d="M3 17 17 3l4 4L7 21z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/>',
    compasso: '<circle cx="12" cy="5" r="2"/><path d="m11 7-5 14M13 7l5 14M8 15h8"/>',
    gru: '<path d="M4 21V4h2v17M6 5h14l-3 3M18 5v6"/><path d="M16 11h4v3h-4z"/>',
    elmetto: '<path d="M3 17h18M5 17a7 7 0 0 1 14 0"/><path d="M10 10V6h4v4"/>',
    lente: '<circle cx="10" cy="10" r="6"/><path d="m21 21-6.5-6.5"/>',
    cartello: '<path d="M4 21V9l8-6 8 6v12"/><path d="M8 13h8v4H8z"/>',
    palazzo: '<path d="M4 21V3h10v18M14 9h6v12"/><path d="M8 7h2M8 11h2M8 15h2M17 13h0M17 17h0"/>',
    server: '<rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/><path d="M7 7h.01M7 17h.01"/>',
    monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 21h8M12 16v5"/>',
    codice: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>',
    antenna: '<path d="M12 12v10M8 22h8"/><path d="M8.5 8.5a5 5 0 0 1 7 0M5.6 5.6a9 9 0 0 1 12.8 0"/><circle cx="12" cy="11" r="1"/>',
    telefono: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
    scudo: '<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z"/>',
    documento: '<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h6M9 17h6"/>',
    bilancia: '<path d="M12 3v18M7 21h10M5 7h14"/><path d="m5 7-3 6h6zM19 7l-3 6h6z"/>',
    calcolatrice: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 18h.01M12 18h.01M16 18h.01"/>',
    lampadina: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
    camion: '<path d="M1 6h13v10H1zM14 10h4l3 3v3h-7"/><circle cx="5.5" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/>',
    auto: '<path d="M5 17h14M3 17v-4l2-5h14l2 5v4"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
    scatola: '<path d="m3 7 9-4 9 4v10l-9 4-9-4z"/><path d="m3 7 9 4 9-4M12 11v10"/>',
    spray: '<path d="M9 3h6v4H9zM8 7h8l1 4v9a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-9z"/><path d="M15 3h3l1 2"/>',
    chiavi: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l2 2M15 8l2 2"/>',
    foglia: '<path d="M11 20A7 7 0 0 1 4 13c0-6 7-10 16-10-1 9-5 17-9 17z"/><path d="M4 21c4-5 7-8 11-11"/>',
    insetto: '<ellipse cx="12" cy="13" rx="4" ry="6"/><path d="M12 7V4M8 4l2 3M16 4l-2 3M4 11h4M16 11h4M4 17h4M16 17h4"/>',
    croce: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/>',
    stetoscopio: '<path d="M6 3v6a4 4 0 0 0 8 0V3"/><path d="M10 13v3a4 4 0 0 0 8 0v-2"/><circle cx="18" cy="12" r="2"/>',
    zampa: '<circle cx="7" cy="9" r="2"/><circle cx="12" cy="6" r="2"/><circle cx="17" cy="9" r="2"/><path d="M8 17a4 4 0 0 1 8 0c0 2-2 3-4 3s-4-1-4-3z"/>',
    cuore: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
    libro: '<path d="M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z"/>',
    cappello: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
    valigetta: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
    megafono: '<path d="M3 10v4h4l8 5V5L7 10z"/><path d="M18 9a4 4 0 0 1 0 6"/>',
    carrello: '<circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/><path d="M3 3h2l2.5 12h11l2-8H7"/>',
    camera: '<rect x="3" y="7" width="18" height="13" rx="2"/><circle cx="12" cy="13" r="3.5"/><path d="M9 7l1.5-3h3L15 7"/>',
    microfono: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    forchetta: '<path d="M7 3v7a2 2 0 0 0 4 0V3M9 10v11M17 3c-2 0-3 3-3 7h3v11"/>',
    calendario: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    persona: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    stella: '<path d="m12 3 2.8 5.8 6.2.9-4.5 4.4 1 6.2L12 17.4 6.5 20.3l1-6.2L3 9.7l6.2-.9z"/>',
    spunta: '<rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 4V2h6v2M9 13l2 2 4-4"/>',
    lucchetto: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4M12 15v2"/>',
    certificato: '<circle cx="12" cy="9" r="6"/><path d="m9 14-2 8 5-3 5 3-2-8"/><path d="m9.5 9 1.7 1.7L14.5 7.5"/>'
  };
  const CATEGORIE = [
    { id: "manutenzione", nome: "Manutenzione e impianti" }, { id: "edilizia", nome: "Edilizia e immobili" },
    { id: "informatica", nome: "Informatica e telecomunicazioni" }, { id: "assicurazioni", nome: "Assicurazioni e consulenza" },
    { id: "trasporti", nome: "Trasporti e logistica" }, { id: "servizi", nome: "Pulizie, sicurezza e servizi" },
    { id: "sanita", nome: "Sanità e assistenza" }, { id: "formazione", nome: "Formazione" },
    { id: "vendita", nome: "Vendita" }, { id: "compliance", nome: "Compliance e certificazioni" }, { id: "altro", nome: "Altro" }
  ];
  const f = (id, nome, tipo, x) => Object.assign({ id, nome, tipo }, x || {});
  const STRUM = f("strumento", "Strumento o macchina", "testo", { obbl: true, cliente: true }), MATR = f("matricola", "Matricola", "testo", { cliente: true }),
    ORE = f("ore", "Ore di lavoro", "numero"), RICAMBI = f("ricambi", "Ricambi usati", "testolungo", { cliente: true }), INDIR = f("indirizzo", "Indirizzo", "testo", { cliente: true }),
    SOPRAL = f("sopralluogo", "Data del sopralluogo", "data", { cliente: true }), PRATICA = f("pratica", "Numero della pratica", "testo", { cliente: true }),
    VALORE = f("valore", "Valore (CHF)", "numero", { cliente: true }), SCAD = f("scadenza", "Scadenza", "data", { cliente: true }),
    FIRMA = f("firma", "Firma del cliente", "firma", { cliente: true }),
    FIRMA_TEC = f("firma_tecnico", "Firma del tecnico", "firma", { cliente: true });
  const m = (id, cat, nome, lavoro, icona, colore, desc, campi) => ({ id, cat, nome, lavoro, icona, colore, desc, campi: campi || [] });
  const MESTIERI = [
    m("manutentore", "manutenzione", "Manutentore", "Intervento", "chiave", "#0e7c66", "Interventi su macchine e strumenti dal cliente o in sede", [STRUM, MATR, ORE, RICAMBI, FIRMA]),
    m("installatore", "manutenzione", "Installatore", "Installazione", "casa", "#2563eb", "Installazioni e collaudi in sede", [STRUM, MATR, f("collaudo", "Collaudo superato", "sino", { cliente: true }), ORE, FIRMA]),
    m("elettricista", "manutenzione", "Elettricista", "Intervento", "fulmine", "#ca8a04", "Impianti elettrici, quadri e illuminazione", [INDIR, f("impianto", "Impianto", "testo"), ORE, RICAMBI, FIRMA]),
    m("idraulico", "manutenzione", "Idraulico", "Intervento", "goccia", "#0284c7", "Impianti idraulici, perdite, sanitari", [INDIR, ORE, RICAMBI, FIRMA]),
    m("frigorista", "manutenzione", "Frigorista e climatizzazione", "Intervento", "fiocco", "#0891b2", "Climatizzatori, celle frigo, pompe di calore", [STRUM, MATR, f("gas", "Gas refrigerante (kg)", "numero"), ORE]),
    m("ascensorista", "manutenzione", "Ascensorista", "Visita", "ascensore", "#475569", "Manutenzione e verifiche di ascensori", [INDIR, MATR, f("fermo", "Impianto fermo", "sino", { cliente: true })]),
    m("antincendio", "manutenzione", "Tecnico antincendio", "Verifica", "fiamma", "#dc2626", "Estintori, idranti, porte tagliafuoco", [INDIR, f("presidi", "Presidi controllati", "numero", { cliente: true }), SCAD]),
    m("tecnico_lab", "manutenzione", "Tecnico di laboratorio", "Intervento", "provetta", "#7c3aed", "Strumenti di analisi: tarature, verifiche, riparazioni", [STRUM, MATR, f("taratura", "Taratura eseguita", "sino", { cliente: true }), ORE]),
    m("elettromedicale", "manutenzione", "Tecnico elettromedicale", "Intervento", "battito", "#db2777", "Apparecchi medicali: verifiche di sicurezza e riparazioni", [STRUM, MATR, f("verifica", "Verifica di sicurezza", "sino", { cliente: true })]),
    m("geometra", "edilizia", "Geometra", "Pratica", "righello", "#b45309", "Rilievi, pratiche edilizie e catastali", [INDIR, PRATICA, SOPRAL]),
    m("architetto", "edilizia", "Architetto", "Progetto", "compasso", "#9333ea", "Progetti, direzione lavori, varianti", [INDIR, f("fase", "Fase", "scelta", { opzioni: ["Rilievo", "Progetto", "Permesso", "Cantiere", "Collaudo"], cliente: true }), SCAD]),
    m("ingegnere", "edilizia", "Ingegnere", "Pratica", "gru", "#1d4ed8", "Calcoli, verifiche strutturali, impianti", [INDIR, PRATICA, SCAD]),
    m("capocantiere", "edilizia", "Capocantiere", "Lavoro", "elmetto", "#ea580c", "Cantieri: avanzamento, squadre, materiali", [INDIR, f("avanzamento", "Avanzamento (%)", "numero", { cliente: true }), f("materiali", "Materiali", "testolungo")]),
    m("perito_edile", "edilizia", "Perito edile", "Perizia", "lente", "#64748b", "Perizie su danni e stime di immobili", [INDIR, SOPRAL, f("stima", "Stima (CHF)", "numero", { cliente: true })]),
    m("agente_immobiliare", "edilizia", "Agente immobiliare", "Visita", "cartello", "#16a34a", "Visite, valutazioni, proposte d'acquisto e affitto", [INDIR, f("immobile", "Immobile", "testo", { cliente: true }), VALORE]),
    m("amministratore", "edilizia", "Amministratore di condominio", "Segnalazione", "palazzo", "#0f766e", "Segnalazioni dei condomini, fornitori, assemblee", [f("condominio", "Condominio", "testo", { obbl: true, cliente: true }), f("scala", "Scala o interno", "testo", { cliente: true }), f("fornitore", "Fornitore incaricato", "testo")]),
    m("sistemista", "informatica", "Sistemista", "Intervento", "server", "#7c3aed", "Server, reti, postazioni, accessi", [f("dispositivo", "Dispositivo o servizio", "testo", { cliente: true }), f("remoto", "Intervento da remoto", "sino"), ORE]),
    m("tecnico_hw", "informatica", "Tecnico hardware", "Intervento", "monitor", "#4f46e5", "PC, stampanti, periferiche", [f("dispositivo", "Dispositivo", "testo", { cliente: true }), MATR, RICAMBI]),
    m("sviluppatore", "informatica", "Sviluppatore", "Richiesta", "codice", "#0f172a", "Siti, gestionali, integrazioni", [f("progetto", "Progetto", "testo", { cliente: true }), f("stima_ore", "Stima (ore)", "numero", { cliente: true })]),
    m("reti", "informatica", "Installatore di reti e fibra", "Installazione", "antenna", "#0369a1", "Cablaggi, fibra, Wi-Fi, antenne", [INDIR, f("prese", "Punti rete", "numero", { cliente: true }), ORE]),
    m("telefonia", "informatica", "Tecnico di telefonia", "Intervento", "telefono", "#0d9488", "Centralini, linee, telefoni", [f("linea", "Linea o numero", "testo", { cliente: true }), ORE]),
    m("assicuratore", "assicurazioni", "Assicuratore", "Pratica", "scudo", "#1e40af", "Polizze, rinnovi e consulenze ai clienti", [f("polizza", "Numero di polizza", "testo", { cliente: true }), f("ramo", "Ramo", "scelta", { opzioni: ["Auto", "Casa", "Vita", "Salute", "Aziende", "Altro"], cliente: true }), SCAD]),
    m("perito_assicurativo", "assicurazioni", "Perito assicurativo", "Perizia", "lente", "#334155", "Sopralluoghi e perizie sui sinistri", [f("sinistro", "Numero di sinistro", "testo", { obbl: true, cliente: true }), SOPRAL, f("danno", "Danno stimato (CHF)", "numero")]),
    m("liquidatore", "assicurazioni", "Liquidatore sinistri", "Sinistro", "documento", "#0f766e", "Gestione e liquidazione dei sinistri", [f("sinistro", "Numero di sinistro", "testo", { obbl: true, cliente: true }), f("importo", "Importo liquidato (CHF)", "numero", { cliente: true })]),
    m("consulente", "assicurazioni", "Consulente", "Consulenza", "lampadina", "#a16207", "Consulenze ad aziende e privati", [f("tema", "Tema", "testo", { cliente: true }), ORE, VALORE]),
    m("commercialista", "assicurazioni", "Commercialista", "Pratica", "calcolatrice", "#15803d", "Contabilità, dichiarazioni, scadenze fiscali", [PRATICA, SCAD, f("anno", "Anno fiscale", "numero", { cliente: true })]),
    m("avvocato", "assicurazioni", "Avvocato", "Pratica", "bilancia", "#7f1d1d", "Pratiche legali, udienze e consulenze", [PRATICA, f("udienza", "Prossima udienza", "data", { cliente: true }), f("controparte", "Controparte", "testo")]),
    m("corriere", "trasporti", "Corriere", "Consegna", "camion", "#c2410c", "Ritiri e consegne con firma", [f("ritiro", "Indirizzo di ritiro", "testo", { cliente: true }), f("consegna", "Indirizzo di consegna", "testo", { obbl: true, cliente: true }), f("colli", "Colli", "numero", { cliente: true }), f("firma", "Firma di chi riceve", "firma", { cliente: true })]),
    m("autista", "trasporti", "Autista", "Viaggio", "auto", "#1f2937", "Trasferimenti di persone o merci", [f("partenza", "Partenza", "testo", { cliente: true }), f("arrivo", "Arrivo", "testo", { cliente: true }), f("km", "Chilometri", "numero")]),
    m("magazziniere", "trasporti", "Magazziniere", "Movimento", "scatola", "#92400e", "Ricevimento, preparazione e spedizione merci", [f("ordine", "Numero d'ordine", "testo", { cliente: true }), f("colli", "Colli", "numero", { cliente: true })]),
    m("traslocatore", "trasporti", "Traslocatore", "Trasloco", "camion", "#9a3412", "Traslochi e sgomberi", [f("partenza", "Da", "testo", { cliente: true }), f("arrivo", "A", "testo", { cliente: true }), f("volume", "Volume (m³)", "numero", { cliente: true }), FIRMA]),
    m("addetto_pulizie", "servizi", "Addetto pulizie", "Turno", "spray", "#0891b2", "Turni di pulizia, aree e checklist", [f("area", "Area", "testo", { obbl: true, cliente: true }), f("turno", "Turno", "scelta", { opzioni: ["Mattina", "Pomeriggio", "Sera", "Notte"], cliente: true }), f("fatto", "Checklist completata", "sino", { cliente: true }), f("firma", "Firma del referente", "firma", { cliente: true })]),
    m("vigilanza", "servizi", "Vigilanza", "Giro", "scudo", "#334155", "Giri di controllo, aperture e chiusure", [f("sito", "Sito", "testo", { obbl: true, cliente: true }), f("punti", "Punti di controllo", "numero", { cliente: true }), f("anomalie", "Anomalie", "testolungo", { cliente: true })]),
    m("portiere", "servizi", "Portiere", "Turno", "chiavi", "#475569", "Portineria, accessi, consegne", [f("sito", "Sito", "testo", { cliente: true }), f("turno", "Turno", "scelta", { opzioni: ["Mattina", "Pomeriggio", "Notte"] })]),
    m("giardiniere", "servizi", "Giardiniere", "Intervento", "foglia", "#15803d", "Verde, potature, irrigazione", [INDIR, f("superficie", "Superficie (m²)", "numero", { cliente: true }), ORE]),
    m("disinfestatore", "servizi", "Disinfestatore", "Intervento", "insetto", "#65a30d", "Disinfestazioni e derattizzazioni", [INDIR, f("prodotto", "Prodotto usato", "testo", { cliente: true }), f("richiamo", "Prossimo passaggio", "data", { cliente: true })]),
    m("medico", "sanita", "Medico", "Visita", "stetoscopio", "#0369a1", "Visite in studio o a domicilio", [f("tipo_visita", "Tipo di visita", "scelta", { opzioni: ["In studio", "A domicilio", "Video"], cliente: true }), f("controllo", "Prossimo controllo", "data", { cliente: true })]),
    m("infermiere", "sanita", "Infermiere a domicilio", "Visita", "croce", "#dc2626", "Prestazioni infermieristiche a casa del paziente", [INDIR, f("prestazione", "Prestazione", "testo", { cliente: true })]),
    m("fisioterapista", "sanita", "Fisioterapista", "Seduta", "persona", "#0d9488", "Sedute e cicli di trattamento", [f("seduta", "Seduta n.", "numero", { cliente: true }), f("ciclo", "Sedute previste", "numero", { cliente: true })]),
    m("oss", "sanita", "Operatore socio-sanitario", "Visita", "cuore", "#e11d48", "Assistenza a domicilio", [INDIR, f("attivita", "Attività", "testolungo")]),
    m("veterinario", "sanita", "Veterinario", "Visita", "zampa", "#a16207", "Visite in ambulatorio o in fattoria", [f("animale", "Animale", "testo", { cliente: true }), f("controllo", "Prossimo controllo", "data", { cliente: true })]),
    m("insegnante", "formazione", "Insegnante", "Lezione", "libro", "#2563eb", "Lezioni, compiti, comunicazioni con le famiglie", [f("materia", "Materia", "testo", { cliente: true }), f("classe", "Classe", "testo", { cliente: true }), f("presente", "Presente", "sino", { cliente: true })]),
    m("formatore", "formazione", "Formatore", "Corso", "cappello", "#7c3aed", "Corsi in azienda o in aula", [f("corso", "Corso", "testo", { cliente: true }), f("partecipanti", "Partecipanti", "numero", { cliente: true }), f("ore", "Ore di corso", "numero", { cliente: true })]),
    m("tutor", "formazione", "Tutor", "Incontro", "persona", "#0891b2", "Affiancamento e tutoraggio", [f("tema", "Tema", "testo", { cliente: true })]),
    m("agente", "vendita", "Agente commerciale", "Visita", "valigetta", "#b45309", "Visite, offerte e rinnovi", [f("prodotto", "Prodotto", "testo", { cliente: true }), VALORE, SCAD]),
    m("promoter", "vendita", "Promoter", "Evento", "megafono", "#db2777", "Promozioni nei punti vendita", [f("punto_vendita", "Punto vendita", "testo", { cliente: true }), f("contatti", "Contatti raccolti", "numero")]),
    m("merchandiser", "vendita", "Merchandiser", "Visita", "carrello", "#ea580c", "Allestimento scaffali e controllo prezzi", [f("punto_vendita", "Punto vendita", "testo", { cliente: true }), f("foto", "Foto scattate", "sino")]),
    m("consulente_iso", "compliance", "Consulente sistemi di gestione ISO", "Consulenza", "spunta", "#0f766e", "Implementazione e mantenimento di sistemi di gestione certificabili", [
      f("norma", "Norma", "scelta", { opzioni: ["ISO 9001 (qualità)", "ISO 14001 (ambiente)", "ISO 45001 (salute e sicurezza)", "ISO/IEC 27001 (sicurezza delle informazioni)", "ISO 22301 (continuità operativa)", "ISO 50001 (energia)", "ISO 37001 (anticorruzione)", "Altra"], obbl: true, cliente: true }),
      f("fase", "Fase", "scelta", { opzioni: ["Analisi iniziale (gap analysis)", "Documentazione", "Formazione", "Audit interno", "Riesame della direzione", "Pronti per la certificazione"], cliente: true }), SCAD]),
    m("consulente_nis2", "compliance", "Consulente NIS2 e cybersicurezza", "Valutazione", "lucchetto", "#1e3a8a", "Adeguamento alla direttiva NIS2: analisi dei rischi, misure, notifiche degli incidenti", [
      f("soggetto", "Soggetto NIS2", "scelta", { opzioni: ["Essenziale", "Importante", "Non soggetto", "Da valutare"], cliente: true }),
      f("ambito", "Ambito", "scelta", { opzioni: ["Analisi dei rischi", "Misure di sicurezza", "Catena di fornitura", "Gestione degli incidenti", "Formazione degli organi di gestione", "Registrazione presso l'autorità"], cliente: true }),
      f("misure", "Misure proposte", "testolungo", { cliente: true }), SCAD]),
    m("dpo", "compliance", "Responsabile della protezione dei dati (DPO)", "Richiesta", "scudo", "#6d28d9", "GDPR e LPD: diritti degli interessati, violazioni dei dati, valutazioni d'impatto", [
      f("tipo_richiesta", "Tipo di richiesta", "scelta", { opzioni: ["Diritto di accesso o cancellazione", "Violazione dei dati (data breach)", "Valutazione d'impatto (DPIA)", "Registro dei trattamenti", "Contratto con il responsabile del trattamento", "Altro"], obbl: true, cliente: true }),
      f("scadenza_notifica", "Scadenza della notifica", "data", { cliente: true })]),
    m("auditor_interno", "compliance", "Auditor interno", "Audit interno", "spunta", "#0369a1", "Audit di prima parte sul proprio sistema di gestione (ISO 19011)", [
      f("norma", "Norma di riferimento", "testo", { obbl: true, cliente: true }), f("processo", "Processo verificato", "testo", { cliente: true }),
      f("nc", "Non conformità", "numero", { cliente: true }), f("oss", "Osservazioni", "numero", { cliente: true }), f("rapporto", "Data del rapporto", "data", { cliente: true }), FIRMA]),
    m("auditor_seconda_parte", "compliance", "Auditor di seconda parte (fornitori)", "Audit al fornitore", "lente", "#9a3412", "Audit esterni sui fornitori per conto del cliente, per qualificarli", [
      f("fornitore_auditato", "Fornitore", "testo", { obbl: true, cliente: true }), f("norma", "Requisiti di riferimento", "testo", { cliente: true }),
      f("esito", "Esito", "scelta", { opzioni: ["Qualificato", "Qualificato con riserva", "Non qualificato"], cliente: true }), f("rapporto", "Data del rapporto", "data", { cliente: true }), FIRMA]),
    m("auditor_certificazione", "compliance", "Auditor di certificazione (terza parte)", "Audit di certificazione", "certificato", "#7f1d1d", "Audit per conto di un organismo di certificazione accreditato (ISO/IEC 17021-1)", [
      f("ruolo_audit", "Ruolo nel gruppo di audit", "scelta", { opzioni: ["Lead auditor", "Auditor", "Esperto tecnico", "Auditor in addestramento"], cliente: true }),
      f("norma", "Norma", "testo", { obbl: true, cliente: true }),
      f("tipo_audit", "Tipo di audit", "scelta", { opzioni: ["Stage 1", "Stage 2", "Sorveglianza", "Rinnovo (ricertificazione)", "Speciale"], obbl: true, cliente: true }),
      f("giornate", "Giornate uomo", "numero", { cliente: true }), f("nc_maggiori", "Non conformità maggiori", "numero", { cliente: true }), f("nc_minori", "Non conformità minori", "numero", { cliente: true }),
      f("raccomandazione", "Raccomandazione", "scelta", { opzioni: ["Certificazione raccomandata", "Raccomandata dopo le azioni correttive", "Non raccomandata"], cliente: true }), FIRMA]),
    m("fotografo", "altro", "Fotografo", "Servizio", "camera", "#111827", "Servizi fotografici e video", [f("luogo", "Luogo", "testo", { cliente: true }), f("consegna_foto", "Consegna delle foto", "data", { cliente: true })]),
    m("tecnico_audio", "altro", "Tecnico audio e luci", "Evento", "microfono", "#4338ca", "Impianti per eventi, montaggi e smontaggi", [f("luogo", "Luogo", "testo", { cliente: true }), f("materiale", "Materiale", "testolungo")]),
    m("catering", "altro", "Catering", "Servizio", "forchetta", "#b91c1c", "Servizi di ristorazione per eventi", [f("luogo", "Luogo", "testo", { cliente: true }), f("coperti", "Coperti", "numero", { cliente: true })]),
    m("organizzatore", "altro", "Organizzatore di eventi", "Evento", "calendario", "#9333ea", "Eventi, fiere, congressi", [f("luogo", "Luogo", "testo", { cliente: true }), f("ospiti", "Ospiti", "numero", { cliente: true }), f("data_evento", "Data dell'evento", "data", { cliente: true })]),
    m("noleggio", "altro", "Noleggio", "Noleggio", "scatola", "#0f766e", "Consegna e ritiro di attrezzature a noleggio", [f("attrezzatura", "Attrezzatura", "testo", { cliente: true }), f("ritiro_data", "Data di ritiro", "data", { cliente: true }), FIRMA])
  ];
  const SETTORI = [
    { id: "laboratorio", nome: "Assistenza strumenti di laboratorio", base: ["manutentore", "installatore", "agente"] },
    { id: "impianti", nome: "Impianti e manutenzione", base: ["manutentore", "elettricista", "idraulico", "frigorista"] },
    { id: "informatica", nome: "Informatica", base: ["sistemista", "tecnico_hw", "sviluppatore"] },
    { id: "edilizia", nome: "Impresa edile", base: ["capocantiere", "geometra", "installatore"] },
    { id: "studio_tecnico", nome: "Studio tecnico", base: ["geometra", "architetto", "ingegnere", "perito_edile"] },
    { id: "immobiliare", nome: "Agenzia immobiliare", base: ["agente_immobiliare", "geometra"] },
    { id: "condominio", nome: "Amministrazione di condomini", base: ["amministratore", "manutentore", "addetto_pulizie"] },
    { id: "assicurazione", nome: "Assicurazioni", base: ["assicuratore", "perito_assicurativo", "liquidatore"] },
    { id: "studio_professionale", nome: "Studio professionale e consulenza", base: ["consulente", "commercialista", "avvocato"] },
    { id: "logistica", nome: "Trasporti e logistica", base: ["corriere", "autista", "magazziniere"] },
    { id: "facility", nome: "Pulizie, vigilanza e facility", base: ["addetto_pulizie", "vigilanza", "giardiniere"] },
    { id: "sanita", nome: "Sanità e assistenza", base: ["medico", "infermiere", "fisioterapista"] },
    { id: "formazione", nome: "Scuola e formazione", base: ["insegnante", "formatore"] },
    { id: "vendita", nome: "Vendita e distribuzione", base: ["agente", "merchandiser", "corriere"] },
    { id: "eventi", nome: "Eventi", base: ["organizzatore", "tecnico_audio", "catering"] },
    { id: "compliance", nome: "Consulenza di compliance (ISO, NIS2, privacy)", base: ["consulente_iso", "consulente_nis2", "auditor_interno", "dpo"] },
    { id: "certificazione", nome: "Organismo di certificazione", base: ["auditor_certificazione", "auditor_seconda_parte"] },
    { id: "altro", nome: "Altro", base: ["manutentore"] }
  ];
  const TIPI = [["testo", "testo"], ["testolungo", "testo lungo"], ["numero", "numero"], ["data", "data"], ["sino", "sì / no"], ["scelta", "scelta da elenco"], ["firma", "firma"]];
  const svg = (k, size) => '<svg viewBox="0 0 24 24" width="' + (size || 20) + '" height="' + (size || 20) + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONE[k] || ICONE.stella) + "</svg>";
  /* la configurazione dell'azienda sopra il catalogo: { settore, attivi:[id], mod:{id:{...}}, nuovi:[{...}] } → elenco completo con «attivo» */
  function effettivi(conf) {
    conf = conf || {};
    const mod = conf.mod || {}, set = sett => (SETTORI.find(s => s.id === sett) || { base: [] }).base;
    const attivi = Array.isArray(conf.attivi) ? conf.attivi : set(conf.settore || "laboratorio");
    const all = MESTIERI.map(x => Object.assign({}, x, mod[x.id] || {}, { id: x.id, cat: x.cat, base: true })).concat((conf.nuovi || []).map(x => Object.assign({}, x, { base: false })));
    /* firme sempre presenti in ogni mestiere (rapportino): quella del cliente e quella del tecnico */
    const firme = c => { const out = (c || []).slice(), ids = out.map(x => x.id);
      if (!out.some(x => x.tipo === "firma" && x.id !== "firma_tecnico") && !ids.includes("firma")) out.push(FIRMA);
      if (!ids.includes("firma_tecnico")) out.push(FIRMA_TEC);
      return out; };
    return all.map(x => Object.assign(x, { campi: firme(x.campi), attivo: attivi.includes(x.id) }));
  }
  /* ---- campo «firma»: si firma con il dito o il mouse; il valore è { img: PNG in base64, nome, at } ---- */
  const escH = x => String(x == null ? "" : x).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const okImg = v => !!(v && typeof v.img === "string" && /^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(v.img));
  const PADS = {};
  function firmaView(v, h) { if (!okImg(v)) return ""; return '<img src="' + escH(v.img) + '" alt="Firma" style="height:' + (h || 56) + 'px;max-width:100%;background:#fff;border:1px solid #d6dfe9;border-radius:8px;vertical-align:middle">' + (v.nome || v.at ? '<small style="display:block;opacity:.75">' + escH(v.nome || "") + (v.at ? " · " + escH(new Date(v.at).toLocaleString("it-CH", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" })) : "") + "</small>" : ""); }
  function firmaHtml(id, v, lab) {
    const has = okImg(v); PADS[id] = { cur: has ? v : undefined };
    return '<div class="field" data-firma="' + escH(id) + '"><span>' + lab + "</span>" +
      (has ? '<div data-firma-cur style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">' + firmaView(v) + '<button type="button" class="btn small" data-firma-new>Rifai la firma</button></div>' : "") +
      '<div data-firma-pad' + (has ? " hidden" : "") + ' style="display:flex;flex-direction:column;gap:6px"><canvas style="width:100%;height:150px;background:#fff;border:1.5px dashed #9aa7b6;border-radius:10px;touch-action:none;cursor:crosshair" aria-label="Spazio per la firma"></canvas>' +
      '<div style="display:flex;gap:8px;align-items:center"><input class="input" data-firma-nome maxlength="80" placeholder="Nome di chi firma" style="flex:1"><button type="button" class="btn small" data-firma-clr>Cancella</button></div><small style="opacity:.7">Firma qui sopra con il dito o il mouse.</small></div></div>';
  }
  function firmaMount(root) {
    (root || document).querySelectorAll("[data-firma]").forEach(box => {
      const id = box.dataset.firma, cv = box.querySelector("canvas"), ctx = cv.getContext("2d");
      const pad = PADS[id] = Object.assign(PADS[id] || {}, { drawn: false, w: 0 });
      const fit = () => { const r = cv.getBoundingClientRect(); if (!r.width) return; const k = window.devicePixelRatio || 1; cv.width = r.width * k; cv.height = r.height * k; ctx.setTransform(k, 0, 0, k, 0, 0); ctx.lineWidth = 2.4; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = "#0b1622"; pad.w = r.width; pad.drawn = false; };
      fit();
      let down = false, last = null;
      const pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
      cv.addEventListener("pointerdown", e => { if (!pad.w) fit(); down = true; last = pos(e); try { cv.setPointerCapture(e.pointerId); } catch (x) {} e.preventDefault(); });
      cv.addEventListener("pointermove", e => { if (!down) return; const p = pos(e); ctx.beginPath(); ctx.moveTo(last[0], last[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); last = p; pad.drawn = true; e.preventDefault(); });
      ["pointerup", "pointercancel"].forEach(t => cv.addEventListener(t, () => { down = false; }));
      box.querySelector("[data-firma-clr]").onclick = () => { ctx.clearRect(0, 0, cv.width, cv.height); pad.drawn = false; };
      const again = box.querySelector("[data-firma-new]");
      if (again) again.onclick = () => { box.querySelector("[data-firma-cur]").hidden = true; box.querySelector("[data-firma-pad]").hidden = false; fit(); };
      pad.read = () => {
        if (!pad.drawn) return pad.cur;
        const out = document.createElement("canvas"), sc = Math.min(1, 600 / cv.width); out.width = Math.round(cv.width * sc); out.height = Math.round(cv.height * sc);
        const o = out.getContext("2d"); o.fillStyle = "#fff"; o.fillRect(0, 0, out.width, out.height); o.drawImage(cv, 0, 0, out.width, out.height);
        return { img: out.toDataURL("image/png"), nome: box.querySelector("[data-firma-nome]").value.trim().slice(0, 80), at: new Date().toISOString() };
      };
    });
  }
  const firmaRead = id => PADS[id] && PADS[id].read ? PADS[id].read() : undefined;
  /* ---- rapportino da stampare (prova senza server; dal vivo il PDF lo crea il server) ----
     d = { brand:{nome,p,s,logo}, t, client, contact, tech, trade, msgs:[{who,by,at,text,files}], link }: solo dati per il cliente */
  /* QR in SVG (serve qrcode.js, caricato solo quando si apre il rapportino) */
  function qrSvg(text, size) {
    if (typeof qrcode !== "function" || !text) return "";
    const q = qrcode(0, "M"); q.addData(text); q.make(); const n = q.getModuleCount(); let r = "";
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) r += "M" + (x + 1) + " " + (y + 1) + "h1v1h-1z";
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size + '" viewBox="0 0 ' + (n + 2) + " " + (n + 2) + '" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="' + r + '" fill="#1b2733"/></svg>';
  }
  function reportHtml(d) {
    const t = d.t, b = d.brand || {}, p = /^#[0-9a-f]{6}$/i.test(b.p || "") ? b.p : "#1e6ff0", s2 = /^#[0-9a-f]{6}$/i.test(b.s || "") ? b.s : "#19c9c9";
    const day = x => { const v = new Date(x); return isNaN(v) ? "" : v.toLocaleDateString("it-CH", { day: "2-digit", month: "2-digit", year: "numeric" }); };
    const stamp = x => { const v = new Date(x); return isNaN(v) ? "" : day(v) + " " + v.toLocaleTimeString("it-CH", { hour: "2-digit", minute: "2-digit" }); };
    const plan = t.plan ? (() => { const v = new Date(); v.setDate(v.getDate() + (+t.plan.day || 0)); return day(v) + " alle " + escH(t.plan.time); })() : "non pianificato";
    const k = d.contact || {}, c = d.client || {}, campi = t.campi || {}, mt = d.trade;
    const val = (f, v) => f.tipo === "sino" ? (v ? "Sì" : "No") : f.tipo === "data" && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v.split("-").reverse().join(".") : escH(v);
    const rows = mt ? mt.campi.filter(f => f.tipo !== "firma" && campi[f.id] !== undefined && campi[f.id] !== "") : [];
    const msgs = (d.msgs || []).filter(m => m.text), files = (d.msgs || []).flatMap(m => (m.files || []).map(f => f.name)).filter(Boolean);
    const row = (l, v) => v ? "<tr><th>" + l + "</th><td>" + v + "</td></tr>" : "";
    const sig = (l, f, who) => '<div class="sg"><small>' + l + '</small><div class="sb">' + (okImg(f) ? '<img src="' + escH(f.img) + '" alt="">' : "") + "</div><small>" + (f ? escH(f.nome || who) + (f.at ? " · " + stamp(f.at) : "") : "Non firmato") + "</small></div>";
    const logo = /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(b.logo || "") ? '<img class="lg" src="' + b.logo + '" alt="">' : "";
    return '<!doctype html><html lang="it"><head><meta charset="utf-8"><title>Rapporto ' + escH(t.id) + "</title><style>" +
      "body{font:13px/1.45 system-ui,sans-serif;color:#1b2733;margin:0}.band{height:6px;background:linear-gradient(90deg," + p + "," + s2 + ")}.pg{padding:22px 34px}" +
      ".hd{display:flex;justify-content:space-between;align-items:center;gap:16px}.hd b{font-size:19px}.lg{max-height:44px;max-width:120px;margin-right:12px;vertical-align:middle}.tt{text-align:right}.tt h1{margin:0;font-size:18px;color:" + p + "}.tt small{color:#5b6b7c}" +
      ".bx{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:18px 0 6px}.bx>div{border:1px solid #d6dfe9;border-radius:8px;padding:10px 12px}h2{font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:" + p + ";margin:16px 0 6px;border-bottom:1px solid #d6dfe9;padding-bottom:3px}.bx h2{border:0;margin:0 0 4px}" +
      "table{border-collapse:collapse;width:100%}th{text-align:left;font-weight:500;color:#7b8a99;font-size:11px;width:30%;padding:3px 6px 3px 0;vertical-align:top}td{padding:3px 0;vertical-align:top}.lv tr:nth-child(odd){background:#f3f6fa}.lv th,.lv td{padding:6px 10px}" +
      ".m{margin:0 0 8px}.m b{font-size:11px;color:#5b6b7c}.m b.c{color:" + p + "}.m p{margin:1px 0 0;white-space:pre-wrap}.sgs{display:grid;grid-template-columns:1fr 1fr;gap:20px}.sb{border:1px solid #d6dfe9;border-radius:6px;height:80px;display:flex;align-items:center;justify-content:center;margin:4px 0}.sb img{max-height:72px;max-width:95%}.sg small{color:#5b6b7c}.qr{display:flex;gap:14px;align-items:center;margin-top:18px}.qr small{color:#5b6b7c}" +
      ".ft{margin-top:26px;border-top:1px solid #d6dfe9;padding-top:6px;font-size:10px;color:#7b8a99}.bar{padding:10px 34px;background:#f3f6fa}@media print{.bar{display:none}}</style></head><body>" +
      '<div class="bar"><button onclick="print()">Stampa o salva come PDF</button></div><div class="band"></div><div class="pg">' +
      '<div class="hd"><div>' + logo + "<b>" + escH(b.nome || "Ticket Farm") + '</b></div><div class="tt"><h1>Rapporto d\'intervento</h1><small>' + escH(t.id) + " · " + (t.state === "Chiuso" ? "chiuso" : escH(String(t.state || "").toLowerCase())) + "</small></div></div>" +
      '<div class="bx"><div><h2>Cliente</h2><table>' + row("Azienda", escH(c.name)) + row("Sede", escH(c.city)) + row("Richiesta di", escH(k.n)) + row("Contatti", [k.mail, k.tel].filter(Boolean).map(escH).join("<br>")) + "</table></div>" +
      "<div><h2>Intervento</h2><table>" + row("Tecnico", escH(d.tech || "Da assegnare")) + row("Data", plan) + row("Aperto il", [t.opened ? day(t.opened) : "", t.origin ? "via " + escH(t.origin) : ""].filter(Boolean).join(" · ")) + row("Stato", escH(t.state)) + "</table></div></div>" +
      "<h2>Richiesta</h2><div>" + escH(t.title) + "</div>" +
      "<h2>Lavoro eseguito" + (mt ? " · " + escH(mt.lavoro + " " + mt.nome) : "") + "</h2>" + (rows.length ? '<table class="lv">' + rows.map(f => row(escH(f.nome), val(f, campi[f.id]))).join("") + "</table>" : '<i style="color:#7b8a99">Nessun dato del lavoro compilato.</i>') +
      (msgs.length ? "<h2>Messaggi con il cliente</h2>" + msgs.map(m => '<div class="m"><b class="' + (m.who === "cliente" ? "c" : "") + '">' + escH(m.by || (m.who === "cliente" ? "Cliente" : "Assistenza")) + (m.at ? " · " + stamp(m.at) : "") + "</b><p>" + escH(m.text) + "</p></div>").join("") : "") +
      (files.length ? "<h2>Allegati</h2>" + files.map(n => "· " + escH(n)).join("<br>") : "") +
      '<h2>Firme</h2><div class="sgs">' + sig("Firma del cliente", campi.firma, k.n || "") + sig("Firma del tecnico", campi.firma_tecnico, d.tech || "") + "</div>" +
      (qrSvg(d.link, 96) ? '<div class="qr">' + qrSvg(d.link, 96) + "<div><b>Il ticket online</b><br><small>Inquadra il codice con il telefono per aprire il ticket nell'app, con la conversazione e gli allegati (serve l'accesso).</small></div></div>" : "") +
      '<div class="ft">Rapporto creato da ' + escH(b.nome || "Ticket Farm") + " il " + stamp(new Date()) + ". Le note interne tra ufficio e tecnico non compaiono nel rapporto.</div></div>" +
      "<script>setTimeout(function(){print()},400)<\/script></body></html>";
  }
  /* apre il rapportino da stampare; se il browser blocca la finestra lo scarica */
  let qrLoad = null;
  const needQr = () => typeof qrcode === "function" ? Promise.resolve() : (qrLoad = qrLoad || new Promise(ok => { const s = document.createElement("script"); s.src = "qrcode.js"; s.onload = s.onerror = () => ok(); document.head.appendChild(s); }));
  function reportOpen(d) {
    const w = window.open("", "_blank");   /* subito, nel clic: altrimenti il browser blocca la finestra */
    if (w) { w.document.write("<p style='font:14px system-ui;padding:20px'>Preparo il rapportino…</p>"); needQr().then(() => { w.document.open(); w.document.write(reportHtml(d)); w.document.close(); }); return true; }
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([reportHtml(d)], { type: "text/html" })); a.download = "Rapporto " + String(d.t.id).replace(/[^A-Za-z0-9-]+/g, "-") + ".html"; document.body.appendChild(a); a.click(); a.remove(); return false;
  }
  /* dal vivo: scarica il PDF creato dal server (con il token dell'accesso) */
  function reportDownload(url, headers, id) {
    return fetch(url, { headers }).then(r => r.ok ? r.blob() : r.json().then(j => Promise.reject(new Error(j.error || r.status)), () => Promise.reject(new Error(r.status)))).then(bl => {
      const a = document.createElement("a"); a.href = URL.createObjectURL(bl); a.download = "Rapporto " + String(id).replace(/[^A-Za-z0-9-]+/g, "-").replace(/^-|-$/g, "") + ".pdf"; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    });
  }
  const api = { ICONE, CATEGORIE, MESTIERI, SETTORI, TIPI, svg, effettivi, firmaHtml, firmaMount, firmaRead, firmaView, reportHtml, reportOpen, reportDownload };
  if (typeof module === "object" && module.exports) module.exports = api; else root.TF_MESTIERI = api;
})(typeof window !== "undefined" ? window : this);
