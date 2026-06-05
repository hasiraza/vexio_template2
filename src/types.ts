/**
 * Orizn.ai Landing Page Typed Definitions
 */

export interface Avatar {
  id: string;
  name: string;
  role: string;
  roleDe: string;
  image: string;
  color: string;
  languages: string[];
  bio: string;
  bioDe: string;
  traits: string[];
  traitsDe: string[];
  mockSpeechGreeting: string;
  mockSpeechGreetingDe: string;
  mockSpeechInteractions: string[];
  mockSpeechInteractionsDe: string[];
}

export interface BenchmarkItem {
  name: string;
  orizn: number; // score 1-100 or latency in ms depending on tab
  tavus: number;
  heygen: number;
  did: number;
  description: string;
  descriptionDe: string;
}

export interface BenchmarkTab {
  id: string;
  name: string;
  nameDe: string;
  metricLabel: string;
  metricLabelDe: string;
  metricSuffix: string;
  isHigherBetter: boolean;
  items: BenchmarkItem[];
}

export interface DemoStep {
  title: string;
  titleDe: string;
  terminalOutput: string[];
  terminalOutputDe: string[];
  code: string;
}

export const AVATARS_DATA: Avatar[] = [
  {
    id: "sophie",
    name: "Sophie",
    role: "Customer Support Expert",
    roleDe: "Kundenservice-Expertin",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop",
    color: "#ff6200",
    languages: ["English", "German", "Spanish"],
    bio: "Optimized for resolving ticket queries, checking shipments, processing instant refunds, and synchronizing with Zendesk.",
    bioDe: "Optimiert für die Lösung von Support-Tickets, Sendungsverfolgung, sofortige Rückerstattungen und die Synchronisation mit Zendesk.",
    traits: ["Patient", "Empathetic", "Logical", "Multilingual"],
    traitsDe: ["Geduldig", "Empathisch", "Logisch", "Mehrsprachig"],
    mockSpeechGreeting: "Hello! I am Sophie, your custom Orizn customer support agent. How can I assist with your customer account today?",
    mockSpeechGreetingDe: "Hallo! Ich bin Sophie, Ihr persönlicher Kundenservice-Agent von Orizn. Wie kann ich Ihnen heute bei Ihrem Kundenkonto helfen?",
    mockSpeechInteractions: [
      "I have analyzed your billing profile. I can issue a full transaction refund immediately to your Visa card ending in 4242.",
      "Certainly! I have automatically registered your system request and filed a direct priority ticket to our support pipeline.",
      "Yes, Orizn custom chatbots support full auto-translation and real-time synchronization with active Webhook listeners."
    ],
    mockSpeechInteractionsDe: [
      "Ich habe Ihr Abrechungsprofil analysiert. Ich kann eine sofortige Rückerstattung auf Ihre Visa-Karte mit der Endung 4242 veranlassen.",
      "Sehr gerne! Ich habe Ihre Systemanfrage automatisch erfasst und ein Priority-Ticket in unserer Support-Pipeline erstellt.",
      "Ja, maßgeschneiderte Orizn-Chatbots unterstützen eine vollständige automatische Übersetzung sowie Echtzeit-Webhooks."
    ]
  },
  {
    id: "liv",
    name: "Liv",
    role: "Lead Qualification Agent",
    roleDe: "Lead-Qualifizierungs-Agent",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=600&auto=format&fit=crop",
    color: "#0066ff",
    languages: ["English", "German", "French"],
    bio: "Boost conversions with proactive lead captures, product qualifications, and interactive scheduling in your pipeline.",
    bioDe: "Steigert Ihre Conversions durch proaktive Lead-Erfassung, Produktberatungen und intelligente Terminvorbereitung.",
    traits: ["Persuasive", "Enthusiastic", "Charming", "Polished"],
    traitsDe: ["Überzeugend", "Enthusiastisch", "Charmant", "Professionell"],
    mockSpeechGreeting: "Hey there! I'm Liv. Looking to scale your inbound lead pipeline? I'd love to show you how our chatbot templates boost capture rate by 44%.",
    mockSpeechGreetingDe: "Hi! Ich bin Liv. Möchten Sie lhre Inbound-Lead-Pipeline skalieren? Gerne zeige ich Ihnen, wie unsere Chatbots Ihre Lead-Erfassungen um 44% steigern.",
    mockSpeechInteractions: [
      "Splendid choice! For organizations scaling outreach, our Standard tier is ideal. It covers 1,000 active sessions monthly.",
      "By adding custom semantic flows, our partners see users report a 3x higher sign-up intent on pricing layouts.",
      "Excellent. I can register your contact details right now and trigger a calendar webhook directly to your business inbox."
    ],
    mockSpeechInteractionsDe: [
      "Hervorragende Wahl! Für wachsende Sales-Teams ist unser Standard-Tarif ideal. Er umfasst 1.000 aktive Chats pro Monat.",
      "Durch den Einsatz semantischer Filter erzielen unsere Partner eine dreimal höhere Registrierungsrate auf Preisseiten.",
      "Perfekt. Ich kann Ihre Kontaktdaten sofort erfassen und einen Kalender-Webhook direkt an Ihr Postfach senden."
    ]
  },
  {
    id: "gabriel",
    name: "Gabriel",
    role: "Calendar & Booking Assistant",
    roleDe: "Kalender- & Buchungs-Assistent",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop",
    color: "#10b981",
    languages: ["English", "German", "Spanish"],
    bio: "Fully integrated voice and text agent specialized in scheduling, rescheduling, and sending personalized Google Calendar invites.",
    bioDe: "Voll integrierter Sprach- und Textagent, der auf Terminbuchungen und den Versand personalisierter Kalendereinladungen spezialisiert ist.",
    traits: ["Organized", "Clear", "Articulate", "Helpful"],
    traitsDe: ["Organisiert", "Klar", "Präzise", "Hilfsbereit"],
    mockSpeechGreeting: "Hi! I'm Gabriel, your appointment scheduling champion. Let me find the perfect slot for our free discovery call.",
    mockSpeechGreetingDe: "Hallo! Ich bin Gabriel, Ihr Terminbuchungs-Assistent. Lassen Sie uns das perfekte Zeitfenster für unser kostenloses Erstgespräch finden.",
    mockSpeechInteractions: [
      "I see our consulting team has open sessions tomorrow at 10:00 AM or 3:00 PM CET. Which one works best for you?",
      "Perfectly scheduled! I have sent an invite to your corporate address and reserved your meeting room with our architect.",
      "No technical integration required. I automatically sync active calendar slots under standard 256-bit encryption safety."
    ],
    mockSpeechInteractionsDe: [
      "Unser Beratungsteam hat morgen um 10:00 Uhr oder um 15:00 Uhr freie Termine. Welcher für Sie am besten geeignet?",
      "Erfolgreich gebucht! Ich habe eine Einladung an Ihre Firmenadresse gesendet und das Meeting für Sie reserviert.",
      "Keine technischen Vorkenntnisse nötig. Wir synchronisieren freie Termine verschlüsselt in Echtzeit für Sie."
    ]
  },
  {
    id: "anne",
    name: "Anne",
    role: "GDPR Compliance Advisor",
    roleDe: "Datenschutz-Beraterin",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=600&auto=format&fit=crop",
    color: "#8b5cf6",
    languages: ["German", "English", "French"],
    bio: "Enterprise-trained bot specializing in strict GDPR regulations, safety logging, and corporate data isolation architectures.",
    bioDe: "Für Unternehmen optimierter Agent, spezialisiert auf DSGVO-Richtlinien, Sicherheitsprotokolle und Datenisolierungs-Konzepte.",
    traits: ["Calm", "Reassuring", "Analytical", "Precise"],
    traitsDe: ["Ruhig", "Beruhigend", "Analytisch", "Präzise"],
    mockSpeechGreeting: "Hello, I am custom auditor Anne. I can answer any questions you have regarding Orizn data host safety, GDPR and SOC-2.",
    mockSpeechGreetingDe: "Guten Tag, ich bin Ihre Compliance-Beraterin Anne. Ich stehe Ihnen bei Fragen zu Datensicherheit, DSGVO und SOC-2 zur Seite.",
    mockSpeechInteractions: [
      "All Orizn enterprise storage files are strictly isolated within certified European cloud centers using full zero-trust database protocols.",
      "Yes, we fully comply with all Standard Contractual Clauses (SCCs), guaranteeing that zero customer data is exposed outwardly.",
      "You are covered. Let me generate a secure privacy overview PDF and forward it to your legal compliance team."
    ],
    mockSpeechInteractionsDe: [
      "Alle Orizn Enterprise-Dateien sind strikt innerhalb zertifizierter europäischer Cloud-Rechenzentren isoliert und per Zero-Trust geschützt.",
      "Ja, wir erfüllen alle Standardvertragsklauseln (SCCs). Somit ist gewährleistet, dass keine Kundendaten nach außen dringen.",
      "Keine Sorge. Ich kann Ihnen ein Sicherheitsdatenblatt erstellen und es direkt an Ihre Rechtsabteilung weiterleiten."
    ]
  }
];

export const BENCHMARKS_DATA: BenchmarkTab[] = [
  {
    id: "overall",
    name: "Outreach Conversion",
    nameDe: "Outreach-Conversion",
    metricLabel: "Lead engagement & response rates",
    metricLabelDe: "Lead-Engagement- & Antwortraten",
    metricSuffix: "%",
    isHigherBetter: true,
    items: [
      {
        name: "Orizn AI Agents",
        orizn: 96,
        tavus: 78,
        heygen: 72,
        did: 64,
        description: "Bespoke custom agent workflows designed specifically for CRM pipeline conversion and lead nurturing.",
        descriptionDe: "Maßgeschneiderte Agenten-Workflows, die speziell auf CRM-Pipelines und Lead-Erfassung ausgelegt sind."
      }
    ]
  },
  {
    id: "naturalness",
    name: "RAG Accuracy",
    nameDe: "RAG-Datenpräzision",
    metricLabel: "Factual retrieval and semantic trust scoring",
    metricLabelDe: "Präzision der Fakten-Recherche",
    metricSuffix: "%",
    isHigherBetter: true,
    items: [
      {
        name: "Orizn AI Agents",
        orizn: 98,
        tavus: 81,
        heygen: 79,
        did: 58,
        description: "Zero-hallucination semantic routing. Employs cross-verifier models to prevent false claims.",
        descriptionDe: "Halluzinationsfreie Antworten dank doppelt verifizierter semantischer Abfragen."
      }
    ]
  },
  {
    id: "responsiveness",
    name: "Server Latency",
    nameDe: "Server-Latenz",
    metricLabel: "Median API roundtrip processing delay",
    metricLabelDe: "Mittlere Verarbeitungszeit der API",
    metricSuffix: "ms",
    isHigherBetter: false,
    items: [
      {
        name: "Orizn AI Agents",
        orizn: 180,
        tavus: 480,
        heygen: 840,
        did: 1200,
        description: "Lower is better. Optimized GPU inference pipelines responding to users in under 200 ms.",
        descriptionDe: "Niedriger ist besser. Optimierte GPU-Inferenz-Pipelines mit einer Antwortgeschwindigkeit von unter 200 ms."
      }
    ]
  },
  {
    id: "interruptibility",
    name: "Data Integration",
    nameDe: "Datenintegration",
    metricLabel: "Multi-channel sync and Webhook latency",
    metricLabelDe: "Schnittstellen-Synchronisationsgeschwindigkeit",
    metricSuffix: "ms",
    isHigherBetter: false,
    items: [
      {
        name: "Orizn AI Agents",
        orizn: 90,
        tavus: 320,
        heygen: 410,
        did: 600,
        description: "Lower is better. Seamless millisecond triggers sync to Slack, WhatsApp and active CRM databases.",
        descriptionDe: "Niedriger ist besser. Nahtlose Trigger-Übermittlung in Millisekunden an Slack, WhatsApp und CRMs."
      }
    ]
  }
];

export const DEMO_STEPS_DATA: DemoStep[] = [
  {
    title: "Tool Calling",
    titleDe: "Funktions-Aufrufe",
    terminalOutput: [
      "» [INFO] Initializing secure agent workspace with Sophie...",
      "» [CLIENT] Webhook handshake complete in 180ms. Stream established.",
      "» [USER] 'Sophie, please process a full invoice refund for my registered transaction and alert Slack.'",
      "» [AGENT] Sophie triggered backend tool: `execute_transaction_refund` in 90ms.",
      "» [SYSTEM] Call returned: Refund of $149 successfully authorized for ID TX-9912.",
      "» [AGENT] Sophie triggered webhook call: `post_to_slack_channel` with payload details.",
      "» [INFO] Workspace synced. Sophie speaks: 'All set! Your refund has been authorized and posted to your billing Slack channel.'"
    ],
    terminalOutputDe: [
      "» [INFO] Sichere Arbeitsumgebung für Sophie-Agenten wird gestartet...",
      "» [CLIENT] Handshake erfolgreich in 180ms abgeschlossen. Verbindung steht.",
      "» [USER] 'Sophie, bitte stoße eine Rückerstattung für meine Rechnung an und benachrichtige Slack.'",
      "» [AGENT] Sophie führt das Tool `execute_transaction_refund` aus (90ms).",
      "» [SYSTEM] System-Antwort: Erstattung im Wert von 149 USD für Buchung TX-9912 genehmigt.",
      "» [AGENT] Sophie führt Webhook `post_to_slack_channel` mit Payload aus.",
      "» [INFO] Workspace synchronisiert. Sophie spricht: 'Alles erledigt! Die Erstattung wurde autorisiert und im Slack-Kanal gepostet.'"
    ],
    code: `import { createOriznAgent } from "@orizn-ai/js-sdk";

// Initialize customized agent with workspace tools
const agent = createOriznAgent(clientId, {
  tools: {
    execute_transaction_refund: async ({ transactionId, amount }) => {
      const resp = await stripe.refunds.create({ transactionId, count: amount });
      return { success: true, refundCode: resp.id };
    },
    post_to_slack_channel: async (payload) => {
      await slack.postToChannel("billing-logs", payload);
      return { status: "notified" };
    }
  }
});`
  },
  {
    title: "Knowledge Base RAG",
    titleDe: "Wissensdatenbank (RAG)",
    terminalOutput: [
      "» [INFO] Querying isolated corporate Vector Database indices...",
      "» [VECTOR] Matching embedded documentation chunk for regulatory v4.pdf",
      "» [USER] 'Is my transaction history shared with external language models?'",
      "» [AGENT] Match score 99.4%: 'All client data remains strictly siloed under HIPAA and SOC-2 rules.'",
      "» [SYSTEM] Verified response routing constraint: strict_enterprise_safety.",
      "» [INFO] Stream synced. Sophie speaks: 'No, all your transactional data is completely isolated. We enforce strict HIPAA and GDPR encryptions.'"
    ],
    terminalOutputDe: [
      "» [INFO] Suche in isolierten Unternehmens-Vektordatenbank-Indizes...",
      "» [VECTOR] Passendes Dokumenten-Segment in 'datenschutz_v4.pdf' gefunden.",
      "» [USER] 'Werden meine Transaktionsdaten mit externen Sprachmodellen geteilt?'",
      "» [AGENT] Treffer-Faktor 99.4%: 'Alle Kundendaten verbleiben strikt isoliert unter DSGVO- und SOC-2-Richtlinien.'",
      "» [SYSTEM] Verifizierte Route von Sicherheitsmodul: strict_enterprise_safety.",
      "» [INFO] Stream synchronisiert. Sophie spricht: 'Nein, Ihre Daten sind absolut isoliert und geschützt. Wir halten uns streng an die DSGVO.'"
    ],
    code: `// Synchronize your corporate data seamlessly
const agent = createOriznAgent(clientId, {
  knowledgeBase: {
    files: ["corporate_refund_regulations.pdf", "compliance_policy.docx"],
    routingPolicy: "strict_hallucination_guard",
    fallbackRoute: "route_to_human_representative",
    embeddingModel: "optimized-semantic-v3"
  }
});`
  },
  {
    title: "Multi-Channel Setup",
    titleDe: "Multi-Kanal-Setup",
    terminalOutput: [
      "» [WEBRTC] Hot-swapping active channel configuration...",
      "» [SYSTEM] Enabled connection path: `WHATSAPP_BUSINESS_API`",
      "» [SYSTEM] Syncing active calendar layout: Gabriel (15-min discovery slots)",
      "» [SYSTEM] Active webhook subscription routing: live CRM synchronization",
      "» [USER] Interrupted session...",
      "» [AGENT] Active chatbot paused flow gracefully, recording interaction logs."
    ],
    terminalOutputDe: [
      "» [WEBRTC] Kanalanbindung wird zur Laufzeit geändert...",
      "» [SYSTEM] Aktivierte Kommunikations-Schnittstelle: `WHATSAPP_BUSINESS_API`",
      "» [SYSTEM] Synchronisation von Kalender-Layout: Gabriel (15-Minuten-Erstgespräch)",
      "» [SYSTEM] Webhook-Abonnement aktiv: Echtzeit-CRM-Abgleich",
      "» [USER] Unterbrechung ausgelöst...",
      "» [AGENT] Chatbot pausiert den Ablauf elegant und sichert den aktuellen Gesprächsstand."
    ],
    code: `// Modify active channel integrations at runtime
const agent = createOriznAgent(clientId);

agent.updateChannels({
  whatsapp: {
    phoneNumberId: "10928471203",
    autoGreeter: true
  },
  slack: {
    installedToChannel: "support-escalations"
  },
  calendly: {
    synchronizedOwner: "architect_team"
  }
});`
  }
];
