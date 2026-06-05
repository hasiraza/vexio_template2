export interface TranslationDict {
  navDemo: string;
  navFeatures: string;
  navDevelopers: string;
  navPricing: string;
  navSignIn: string;
  navStartBuilding: string;
  navLiveDemo: string;
  
  heroPillTag: string;
  heroPillText: string;
  heroTitleBase: string;
  heroTitleHighlighted: string[];
  heroDescription: string;
  heroBtnTalk: string;
  heroBtnPlay: string;
  heroNoCard: string;

  demoPill: string;
  demoTitle: string;
  demoSub: string;
  demoActiveStream: string;
  demoMute: string;
  demoUnmute: string;
  demoReset: string;
  demoInteractiveSettings: string;
  demoAgentMood: string;
  demoAgentPitch: string;
  demoPlaceholder: string;
  demoSend: string;
  demoPresetLabel: string;
  demoTimelineTitle: string;
  demoTimelineSubtitle: string;

  featuresPill: string;
  featuresTitle: string;
  featuresSub: string;

  benchPill: string;
  benchTitle: string;
  benchSub: string;
  benchMetricOverall: string;
  benchMetricNatural: string;
  benchMetricResponsive: string;
  benchMetricInterrupt: string;
  benchHigherBetter: string;
  benchLowerBetter: string;
  benchGraphPlaceholder: string;

  devPill: string;
  devTitle: string;
  devSub: string;
  devInstruction1: string;
  devInstruction2: string;
  devReadDocs: string;
  devInteractiveTab: string;
  devTimelineTab: string;

  pricingPill: string;
  pricingTitle: string;
  pricingSub: string;
  pricingMonthly: string;
  pricingYearly: string;
  pricingDiscount: string;
  pricingIncludedHeader: string;
  pricingEnterpriseCTA: string;
  pricingEnterpriseSub: string;
  pricingComplianceFooter: string;

  faqPill: string;
  faqTitle: string;
  faqSub: string;
  faqItems: { q: string; a: string }[];

  footerCTAHeader: string;
  footerCTAButton: string;
  footerSlogan: string;
  footerColServices: string;
  footerColResources: string;
  footerColConnect: string;
  footerCopyright: string;

  // New keys aligned with high fidelity updates
  devPlatformBadge: string;
  devPlatformTitle: string;
  devPlatformSubtitle: string;
  showcaseBadge: string;
  showcaseTitle: string;
  showcaseSubtitle: string;
  footerCtaTitle: string;
  heroAnnouncement: string;
  heroTitlePart1: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  heroCtaTagline: string;
  heroShowcaseTitle: string;
  heroShowcaseBadge: string;
  statusIndicator: string;
  heroTrustedBy: string;
  latencyAuditBadge: string;
  latencyAuditTitle: string;
  latencyAuditSubtitle: string;
  pricingBadge: string;
  pricingSubtitle: string;
  demoPlaygroundBadge: string;
  demoPlaygroundTitle: string;
  demoPlaygroundSubtitle: string;
  activeStreamText: string;
  statusProcessing: string;
  statusAwaiting: string;
  controlHeader: string;
  controlEmotionLabel: string;
  controlPitchLabel: string;
  timelineTitle: string;
  timelineSubtitle: string;
  generatingResponseText: string;
  presetsTitle: string;
}

export const translations: Record<"en" | "de", TranslationDict> = {
  en: {
    navDemo: "How It Works",
    navFeatures: "Solutions",
    navDevelopers: "Integrations",
    navPricing: "Packages",
    navSignIn: "Sign In",
    navStartBuilding: "Start my project",
    navLiveDemo: "How It Works",

    heroPillTag: "Orizn AI",
    heroPillText: "Read our custom integration announcement",
    heroTitleBase: "Custom AI agents",
    heroTitleHighlighted: [
      "your support desk",
      "your sales funnel",
      "your automated calendar",
      "your custom workflows",
      "your enterprise scaling"
    ],
    heroDescription: "We design, build, and deploy custom AI agents for businesses. Done-for-you chatbot development with enterprise security. Web, WhatsApp, and Slack deployment with sub-second processing speed.",
    heroBtnTalk: "Talk with Sophie Agent",
    heroBtnPlay: "Play Sandbox Simulator",
    heroNoCard: "GDPR Compliant & HIPAA Ready",

    demoPill: "Interactive Chatbot Playground",
    demoTitle: "Your AI partner. Ready to deploy.",
    demoSub: "Chat with any of our active customer agents. Watch them fire background tool-calls, trigger database syncs, or modify parameters inside the live developer console.",
    demoActiveStream: "ACTIVE CHATBOT DEPLOYMENT",
    demoMute: "Mute TTS Audio",
    demoUnmute: "Unmute TTS Audio",
    demoReset: "Reset Simulation Logs",
    demoInteractiveSettings: "Dynamic Context Controls",
    demoAgentMood: "Agent Mood Override",
    demoAgentPitch: "Voice Pitch Synthesis",
    demoPlaceholder: "Type a reply to test tool calling...",
    demoSend: "Send Message",
    demoPresetLabel: "Simulus prompt triggers:",
    demoTimelineTitle: "System & Tool Execution Logs",
    demoTimelineSubtitle: "Watch agent triggers process in millisecond real-time",

    featuresPill: "Full-Stack Capabilities",
    featuresTitle: "AI agents tailored to your business needs",
    featuresSub: "We build, optimize, and maintain everything for you. From knowledge integration to customized CRM routing pipelines.",

    benchPill: "Platform Benchmarks",
    benchTitle: "Why Orizn AI leads chatbot intelligence",
    benchSub: "High-accuracy context matching and super-low latency. See how our bespoke semantic routing ranks against standard platforms.",
    benchMetricOverall: "Context Matching Accuracy",
    benchMetricNatural: "Conversational Flow Coherence",
    benchMetricResponsive: "Median Response Delay",
    benchMetricInterrupt: "VAD Real-time Interruption Delay",
    benchHigherBetter: "Higher is better",
    benchLowerBetter: "Lower is better",
    benchGraphPlaceholder: "Orizn custom routers deliver isolated GPU acceleration",

    devPill: "Developer Integrations",
    devTitle: "Deploy tailored workflows to your channels",
    devSub: "Our team handles the backend, leaving clean API endpoints and Webhook listeners designed for your tech stack.",
    devInstruction1: "Installs complete agent configurations instantly using OAuth",
    devInstruction2: "Compatible with custom standard Node.js & Next.js connectors",
    devReadDocs: "Read Quickstart documentation",
    devInteractiveTab: "Live Chat Session",
    devTimelineTab: "Developer Tool Terminal",

    pricingPill: "Done-for-you Plans",
    pricingTitle: "Flexible pricing for developers and businesses",
    pricingSub: "Unlock Cara-3 photorealistic video quality. Real-time sub-second streams with unconstrained API capacity.",
    pricingMonthly: "Monthly payment",
    pricingYearly: "Yearly subscription",
    pricingDiscount: "Save -20%",
    pricingIncludedHeader: "Included Capabilities:",
    pricingEnterpriseCTA: "Contact Our Architect",
    pricingEnterpriseSub: "Tailored to usage footprint",
    pricingComplianceFooter: "SOC-2 Type II Certified  |  GDPR Compliant Relational Security  |  99.99% Guaranteed Cloud Stream SLA",

    faqPill: "Got questions?",
    faqTitle: "Frequently Asked Questions",
    faqSub: "Find clear advice regarding onboarding, pricing models, and secure data pipelines.",
    faqItems: [
      {
        q: "Why USD 690+/mo when there are tools for USD 29/mo?",
        a: "Unlike self-serve platforms where you have to spend weeks building, prompting, coding, and debugging yourself, Orizn AI is a fully loaded 'done-for-you' service. We design, build, integrate, securely host, and continuously tune the conversational agents to work perfectly with your CRM database and systems."
      },
      {
        q: "How does getting started work?",
        a: "We begin with a brief discovery call to map your business use case. Our architecture team prepares a prototype within 3 days. Once validated, we configure secure tool integration, match your brand guidelines, and deploy inside your product."
      },
      {
        q: "Is there a free trial?",
        a: "Yes! We set up a fully simulated demo sandbox utilizing your custom documentation free of charge, allowing you to thoroughly test high-fidelity responses of the customized chatbot before commiting to a monthly plan."
      },
      {
        q: "Is my data secure?",
        a: "Absolutely. All conversation clusters run on enterprise-grade isolated virtual servers. We are fully SOC-2 Type II compliant and GDPR-compliant. We never leverage clinical or financial records as training sets for public language structures."
      },
      {
        q: "What if my needs change — can I switch plans?",
        a: "Yes! You can upgrade, downgrade, or transition from monthly standard plans to custom dedicate enterprise clusters at any point with instant workspace migration."
      },
      {
        q: "Does my team need technical skills?",
        a: "None at all. We take care of 100% of the software engineering, RAG setup, prompt refinement, channel endpoints, Webhook listeners, and analytics dashboards for you."
      }
    ],

    footerCTAHeader: "Ready to deploy an intelligent agent for your company?",
    footerCTAButton: "Book free discovery call",
    footerSlogan: "Custom-built, enterprise-grade AI agents that boost user engagement and streamline operations.",
    footerColServices: "AI Capabilities",
    footerColResources: "Useful Resources",
    footerColConnect: "Connect",
    footerCopyright: "© 2026 Orizn Labs Inc. All rights reserved.",

    // New key values
    devPlatformBadge: "Orizn Developer Platform & SDK",
    devPlatformTitle: "Build custom cognitive agent integration flows",
    devPlatformSubtitle: "Connect any AI brain—your custom LLM, document store, or CRM databases. Our JavaScript SDK handles millisecond request delivery, Webhook integrations, and automated pipeline coordination out of the box.",
    showcaseBadge: "High-Performance Integrations",
    showcaseTitle: "Any channel. Any database.",
    showcaseSubtitle: "Connect your agents to Web, WhatsApp, Slack, Teams, SMS and email. Our secure system hooks up with HubSpot, Salesforce, Zendesk, Stripe, and Google Calendar.",
    footerCtaTitle: "Build the future of customer experience. Today.",
    heroAnnouncement: "Read our custom agent strategy research ↗",
    heroTitlePart1: "Bespoke custom AI agents for",
    heroCtaPrimary: "Talk with Sophie",
    heroCtaSecondary: "Play Sandbox Playground",
    heroCtaTagline: "GDPR-Compliant & SOC-2 Ready",
    heroShowcaseTitle: "Explore our active customer agents",
    heroShowcaseBadge: "Orizn-3 flagship models",
    statusIndicator: "ACTIVE AGENT",
    heroTrustedBy: "TRUSTED BY ENTERPRISES AND DEVELOPERS WORLDWIDE",
    latencyAuditBadge: "Integration Audits (2026)",
    latencyAuditTitle: "Industry's highest factual precision.",
    latencyAuditSubtitle: "Compare factual matching accuracy and low-friction latency. Orizn custom routers deliver isolated GPU acceleration, responding to questions instantly without any awkward hallucination.",
    pricingBadge: "Done-for-you Plans",
    pricingSubtitle: "Transparent custom agent pricing. Fully managed service with automatic billing, SOC-2 safety, and certified European Union data storage.",
    demoPlaygroundBadge: "Interactive Chatbot Playground",
    demoPlaygroundTitle: "Your AI partner. Ready to deploy.",
    demoPlaygroundSubtitle: "Chat with any of our active corporate agents. Watch them trigger simulated Stripe transaction refunds, query isolated vector databases, or log Webhooks inside the developer terminal.",
    activeStreamText: "ACTIVE CHATBOT DEPLOYMENT",
    statusProcessing: "Processing request",
    statusAwaiting: "AWAITING USER MESSAGE",
    controlHeader: "Configure Chat Context Parameters",
    controlEmotionLabel: "AGENT SYSTEM ROLE",
    controlPitchLabel: "AGENT RESPONSE MODE",
    timelineTitle: "Live System & Tool Logs",
    timelineSubtitle: "Handshake complete. Average latency ~180ms.",
    generatingResponseText: "Triggering database queries",
    presetsTitle: "Preset Conversation Prompts"
  },
  de: {
    navDemo: "Ablauf",
    navFeatures: "Lösungen",
    navDevelopers: "Integrationen",
    navPricing: "Pakete",
    navSignIn: "Anmelden",
    navStartBuilding: "Projekt starten",
    navLiveDemo: "Ablauf",

    heroPillTag: "Orizn AI",
    heroPillText: "Lesen Sie unsere neue Ankündigung zur Systemintegration",
    heroTitleBase: "Maßgeschneiderte KI-Agenten für",
    heroTitleHighlighted: [
      "Ihren Kundendienst",
      "Ihren Verkaufstrichter",
      "Ihre Terminbuchung",
      "Ihre Workflows",
      "Ihr Enterprise-Wachstum"
    ],
    heroDescription: "Wir konzipieren, bauen und implementieren maßgeschneiderte KI-Agenten für Unternehmen. Schlüsselfertige Chatbot-Entwicklung mit erstklassiger Sicherheit. Bereitstellung für Web, WhatsApp und Slack mit Reaktionszeiten im Millisekundenbereich.",
    heroBtnTalk: "Mit Sophie Agent sprechen",
    heroBtnPlay: "Sandbox-Simulator starten",
    heroNoCard: "DSGVO-konform & HIPAA-bereit",

    demoPill: "Interaktiver Playground",
    demoTitle: "Ihr KI-Partner. Bereit für den Einsatz.",
    demoSub: "Testen Sie unsere aktiven Kundenagenten. Beobachten Sie, wie sie im Hintergrund Tool-Aufrufe ausführen, Datenbanken synchronisieren oder Parameter im Entwickler-Terminal anpassen.",
    demoActiveStream: "AKTIVER CHATBOT-AGENT",
    demoMute: "Audio stummschalten",
    demoUnmute: "Audio aktivieren",
    demoReset: "Simulierte Logdatei zurücksetzen",
    demoInteractiveSettings: "Dynamische Kontextsteuerung",
    demoAgentMood: "Agenten-Stimmung erzwingen",
    demoAgentPitch: "Stimmsynthese anpassen",
    demoPlaceholder: "Nachricht schreiben, um Tools zu testen...",
    demoSend: "Senden",
    demoPresetLabel: "Simulierte Prompt-Auslöser:",
    demoTimelineTitle: "System- & Tool-Ausführungsprotokolle",
    demoTimelineSubtitle: "Verfolgen Sie Agenten-Aktionen in Millisekunden-Echtzeit",

    featuresPill: "Full-Stack-Fähigkeiten",
    featuresTitle: "Perfekt auf Ihr Unternehmen abgestimmt",
    featuresSub: "Wir übernehmen die gesamte Entwicklung, Optimierung und Wartung für Sie – von der CRM-Anbindung bis zur systemweiten Datenpflege.",

    benchPill: "System-Benchmarks",
    benchTitle: "Warum Orizn AI führend ist",
    benchSub: "Kontext-Genauigkeit auf höchstem Niveau und extrem niedrige Ladezeiten. Sehen Sie, wie unsere semantischen Router im Vergleich abschneiden.",
    benchMetricOverall: "Kontext-Genauigkeit (Matching)",
    benchMetricNatural: "Konversationsfluss & Kohärenz",
    benchMetricResponsive: "Mittlere Antwortverzögerung",
    benchMetricInterrupt: "Unterbrechungs-Reaktionszeit (VAD)",
    benchHigherBetter: "Höher ist besser",
    benchLowerBetter: "Niedriger ist besser",
    benchGraphPlaceholder: "Orizn Custom Router bieten dedizierte GPU-Beschleunigung",

    devPill: "Entwickler-Integrationen",
    devTitle: "Nahtlose Bereitstellung in Ihren Kanälen",
    devSub: "Unser Team kümmert sich um das gesamte Backend und stellt saubere API-Endpunkte und Webhook-Listener bereit, die zu Ihrem Tech-Stack passen.",
    devInstruction1: "Installiert vollständige Agenten-Konfigurationen in Sekunden via OAuth",
    devInstruction2: "Kompatibel mit Node.js- und Next.js-Konnektoren der Enterprise-Klasse",
    devReadDocs: "Dokumentation lesen",
    devInteractiveTab: "Live Chat-Sitzung",
    devTimelineTab: "Entwickler-Terminal",

    pricingPill: "Rundum-Sorglos-Pläne",
    pricingTitle: "Flexible Preisgestaltung für Entwickler und Firmen",
    pricingSub: "Schalten Sie die fotorealistische Qualität von Cara-3 frei. Sub-Sekunden-Streams ohne API-Einschränkungen.",
    pricingMonthly: "Monatliche Zahlung",
    pricingYearly: "Jährliches Abonnement",
    pricingDiscount: "Sparen Sie -20%",
    pricingIncludedHeader: "Inklusive Leistungen:",
    pricingEnterpriseCTA: "Architektur-Team kontaktieren",
    pricingEnterpriseSub: "Abgestimmt auf Ihr Nutzungsvolumen",
    pricingComplianceFooter: "SOC-2 Typ II zertifiziert  |  DSGVO-konforme Datensicherheit  |  99,99% garantierte Cloud-SLA",

    faqPill: "Haben Sie Fragen?",
    faqTitle: "Häufig gestellte Fragen",
    faqSub: "Hier finden Sie klare Antworten zur Implementierung, Preisen und der DSGVO-Datensicherheit.",
    faqItems: [
      {
        q: "Warum ab 690 USD/Monat, wenn andere Tools 29 USD kosten?",
        a: "Im Gegensatz zu Do-It-Yourself-Software, bei der Sie wochenlang selbst bauen, texten, programmieren und Fehler beheben müssen, ist Orizn AI ein 'Rundum-Sorglos'-Service (done-for-you). Wir konzipieren, bauen, integrieren, hosten sicher und optimieren die KI-Agenten für Sie, sodass sie perfekt mit Ihren Datenbanken kommunizieren."
      },
      {
        q: "Wie funktioniert der Start?",
        a: "Wir beginnen mit einem Erstgespräch, um Ihre Anforderungen zu erfassen. Unser Team erstellt innerhalb von 3 Tagen einen funktionstüchtigen Prototyp. Nach der Freigabe binden wir den Chatbot an Ihre Systeme an und stellen ihn online."
      },
      {
        q: "Gibt es eine kostenlose Testphase?",
        a: "Ja! Wir erstellen für Sie unverbindlich und kostenfrei eine Test-Sandbox auf Basis Ihrer eigenen Dokumente. So können Sie die präzisen Antworten des Chatbots ausgiebig testen, bevor Sie sich festlegen."
      },
      {
        q: "Sind meine Daten sicher?",
        a: "Absolut. Alle Chat-Wissensdatenbanken laufen auf isolierten, virtualisierten Servern europäischer Hoster. Wir arbeiten SOC-2-konform und streng nach der DSGVO. Ihre Daten werden niemals zum Training öffentlicher Sprachmodelle verwendet."
      },
      {
        q: "Kann ich meinen Tarif später ändern?",
        a: "Selbstverständlich! Sie können jederzeit upgraden, downgraden oder von einem Standardtarif auf einen dedizierten Enterprise-Cluster wechseln. Die Migration Ihrer Daten erfolgt vollautomatisch."
      },
      {
        q: "Benötigt mein Team technisches Vorwissen?",
        a: "Nein, überhaupt nicht. Wir übernehmen 100% des Software-Engineerings, das RAG-Setup, Prompt-Refinements, Webhooks und Ihre Analyse-Dashboards."
      }
    ],

    footerCTAHeader: "Bereit, einen intelligenten KI-Agenten für Ihr Unternehmen zu starten?",
    footerCTAButton: "Kostenloses Erstgespräch buchen",
    footerSlogan: "Maßgeschneiderte KI-Chatbots für Unternehmen, die Conversions steigern und Betriebskosten senken.",
    footerColServices: "KI-Lösungen",
    footerColResources: "Ressourcen",
    footerColConnect: "Kontakt",
    footerCopyright: "© 2026 Orizn Labs Inc. Alle Rechte vorbehalten.",

    // German translations updated
    devPlatformBadge: "Orizn Entwickler-Plattform & SDK",
    devPlatformTitle: "Bauen Sie maßgeschneiderte kognitive Agenten-Workflows",
    devPlatformSubtitle: "Verbinden Sie jedes beliebige KI-Gehirn – Ihr individuelles LLM, Dokumentenspeicher oder CRM-Datenbanken. Unser JavaScript-SDK kümmert sich um das gesamte Inferenzhandling, Webhooks und nahtlose Systemintegrationen in Echtzeit.",
    showcaseBadge: "Hochleistungs-Integrationen",
    showcaseTitle: "Jeder Kanal. Jede Datenbank.",
    showcaseSubtitle: "Verbinden Sie Ihre Agenten mit Web, WhatsApp, Slack, Teams, SMS und E-Mail. Unsere sichere Anbindung unterstützt HubSpot, Salesforce, Zendesk, Stripe und Google Kalender.",
    footerCtaTitle: "Bauen Sie die Zukunft des Kundenservice. Heute.",
    heroAnnouncement: "Zukunftsstudie über maßgeschneiderte KI-Agenten lesen ↗",
    heroTitlePart1: "Maßgeschneiderte KI-Agenten für",
    heroCtaPrimary: "Mit Sophie sprechen",
    heroCtaSecondary: "Sandbox-Playground testen",
    heroCtaTagline: "DSGVO-konform & SOC-2 zertifiziert",
    heroShowcaseTitle: "Entdecken Sie unsere aktiven Kundenagenten",
    heroShowcaseBadge: "Orizn-3 Flaggschiff-Modelle",
    statusIndicator: "AKTIVER AGENT",
    heroTrustedBy: "WELTWEIT VON ENTWICKLERN UND UNTERNEHMEN GENUTZT",
    latencyAuditBadge: "Integrations-Audits (2026)",
    latencyAuditTitle: "Die höchste Fakten-Genauigkeit der Branche.",
    latencyAuditSubtitle: "Vergleichen Sie Fakten-Genauigkeit und Reaktionszeiten. Die Pipeline von Orizn reagiert in Millisekunden, ganz ohne Halluzinationen oder störende Verzögerungen.",
    pricingBadge: "Rundum-Sorglos-Pläne",
    pricingSubtitle: "Transparente Preisgestaltung für maßgeschneiderte Agenten im Rundum-Sorglos-Paket. DSGVO-Sicherheit und EU-Speicherung garantieren optimalen Schutz.",
    demoPlaygroundBadge: "Interaktiver Chatbot-Playground",
    demoPlaygroundTitle: "Ihr Partner für automatisierte Abläufe.",
    demoPlaygroundSubtitle: "Schreiben oder sprechen Sie mit unseren aktiven Cara-3 Agenten. Lösen Sie Test-Rückerstattungen aus, simulieren Sie Datenbank-Abfragen und verfolgen Sie die API-Aufrufe im Entwickler-Terminal.",
    activeStreamText: "AKTIVER CHATBOT-AGENT",
    statusProcessing: "Anfrage wird verarbeitet",
    statusAwaiting: "BEREIT FÜR IHRE EINGABE",
    controlHeader: "Konfigurieren Sie die Ablauf-Parameter",
    controlEmotionLabel: "AGENTEN-SYSTEMROLLE",
    controlPitchLabel: "AGENTEN-ANTWORTMODUS",
    timelineTitle: "System- & Tool-Protokoll",
    timelineSubtitle: "Verbindung hergestellt. Durchschnittliche Latenz: ~180ms.",
    generatingResponseText: "Datenbank-Abfrage läuft",
    presetsTitle: "Vorgefertigte Gesprächs-Prompts"
  }
};
