export type GuideId =
  | "pc-upgrade"
  | "pc-compatibility"
  | "pc-troubleshoot"
  | "cleaning-finder";

export type GuideStep = {
  id: string;
  title: string;
  prompt: string;
  field?: string;
  options?: Array<{ label: string; value: string }>;
};

export type GuideTemplate = {
  id: GuideId;
  title: string;
  summary: string;
  steps: GuideStep[];
};

export const CHAT_GUIDES: Record<GuideId, GuideTemplate> = {
  "pc-upgrade": {
    id: "pc-upgrade",
    title: "PC Upgrade Guide",
    summary: "GPU/CPU/RAM/PSU Upgrades Schritt fur Schritt.",
    steps: [
      {
        id: "goal",
        title: "Ziel",
        prompt: "Was willst du primar verbessern?",
        field: "goal",
        options: [
          { label: "Mehr FPS", value: "gaming" },
          { label: "Creator/Rendering", value: "creator" },
          { label: "Leiser/effizient", value: "efficiency" }
        ]
      },
      {
        id: "budget",
        title: "Budget",
        prompt: "Wie hoch ist dein Upgrade-Budget?",
        field: "budget",
        options: [
          { label: "Bis 300 EUR", value: "low" },
          { label: "300-700 EUR", value: "mid" },
          { label: "700+ EUR", value: "high" }
        ]
      },
      {
        id: "ram-type",
        title: "RAM Typ",
        prompt: "Welchen RAM-Typ nutzt dein Mainboard?",
        field: "ramType",
        options: [
          { label: "DDR4", value: "DDR4" },
          { label: "DDR5", value: "DDR5" },
          { label: "Unbekannt", value: "unknown" }
        ]
      },
      {
        id: "psu",
        title: "Netzteil",
        prompt: "Welche PSU-Leistung hast du aktuell?",
        field: "psuWatt",
        options: [
          { label: "500-600W", value: "550" },
          { label: "650-750W", value: "700" },
          { label: "850W+", value: "850" }
        ]
      }
    ]
  },
  "pc-compatibility": {
    id: "pc-compatibility",
    title: "Kompatibilitats-Check",
    summary: "Sockel, RAM, PSU und Formfaktor validieren.",
    steps: [
      {
        id: "socket",
        title: "CPU Sockel",
        prompt: "Welchen CPU-Sockel nutzt dein Mainboard?",
        field: "socket",
        options: [
          { label: "AM5", value: "AM5" },
          { label: "AM4", value: "AM4" },
          { label: "LGA1700", value: "LGA1700" },
          { label: "Unbekannt", value: "unknown" }
        ]
      },
      {
        id: "ram-type",
        title: "RAM Typ",
        prompt: "Welcher RAM-Typ soll genutzt werden?",
        field: "ramType",
        options: [
          { label: "DDR4", value: "DDR4" },
          { label: "DDR5", value: "DDR5" },
          { label: "Unbekannt", value: "unknown" }
        ]
      },
      {
        id: "form-factor",
        title: "Gehauseformat",
        prompt: "Welchen Formfaktor hat dein Gehause?",
        field: "formFactor",
        options: [
          { label: "Mini", value: "Mini" },
          { label: "Mid", value: "Mid" },
          { label: "Unbekannt", value: "unknown" }
        ]
      },
      {
        id: "psu",
        title: "PSU Watt",
        prompt: "Wieviel Watt hat dein Netzteil?",
        field: "psuWatt",
        options: [
          { label: "500W", value: "500" },
          { label: "650W", value: "650" },
          { label: "750W+", value: "750" },
          { label: "Unbekannt", value: "unknown" }
        ]
      }
    ]
  },
  "pc-troubleshoot": {
    id: "pc-troubleshoot",
    title: "Troubleshooting: PC startet nicht",
    summary: "Schnelle Diagnose von Strom, RAM und POST.",
    steps: [
      {
        id: "symptom",
        title: "Symptom",
        prompt: "Was passiert beim Einschalten?",
        field: "symptom",
        options: [
          { label: "Keine LEDs", value: "no-power" },
          { label: "LEDs an, kein Bild", value: "no-display" },
          { label: "Bootloop", value: "boot-loop" }
        ]
      },
      {
        id: "recent-change",
        title: "Letzte Anderung",
        prompt: "Gab es kurz vor dem Fehler ein Upgrade?",
        field: "recentChange",
        options: [
          { label: "GPU Upgrade", value: "gpu" },
          { label: "RAM Upgrade", value: "ram" },
          { label: "Keine Anderung", value: "none" }
        ]
      }
    ]
  },
  "cleaning-finder": {
    id: "cleaning-finder",
    title: "Reinigungsmittel Finder",
    summary: "Passende Produkte nach Oberflache, Schmutz und Sicherheit.",
    steps: [
      {
        id: "surface",
        title: "Oberflache",
        prompt: "Welche Oberflache willst du reinigen?",
        field: "surface",
        options: [
          { label: "Display", value: "display" },
          { label: "Lufter / Case", value: "case" },
          { label: "Kontakte", value: "contacts" },
          { label: "Tastatur", value: "keyboard" }
        ]
      },
      {
        id: "dirt",
        title: "Verschmutzung",
        prompt: "Welche Verschmutzung liegt vor?",
        field: "dirt",
        options: [
          { label: "Staub", value: "dust" },
          { label: "Fett", value: "grease" },
          { label: "Klebrig", value: "sticky" }
        ]
      },
      {
        id: "application",
        title: "Anwendung",
        prompt: "Wie willst du es anwenden?",
        field: "application",
        options: [
          { label: "Spruhen", value: "spray" },
          { label: "Wischen", value: "wipe" },
          { label: "Pinseln", value: "brush" }
        ]
      },
      {
        id: "safety",
        title: "Sicherheit",
        prompt: "Brauchst du ESD-/materialschonende Hinweise?",
        field: "safety",
        options: [
          { label: "Ja", value: "strict" },
          { label: "Standard", value: "standard" }
        ]
      }
    ]
  }
};

export const QUICK_REPLIES: Array<{ label: string; guideId: GuideId }> = [
  { label: "PC Upgrade Guide", guideId: "pc-upgrade" },
  { label: "Kompatibilitats-Check", guideId: "pc-compatibility" },
  { label: "PC startet nicht", guideId: "pc-troubleshoot" },
  { label: "Reinigungsmittel Finder", guideId: "cleaning-finder" }
];
