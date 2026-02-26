export type GuideLevel = "Einsteiger" | "Mittel" | "Fortgeschritten";
export type GuideTopic =
  | "Aufbau"
  | "Reinigung"
  | "Wartung"
  | "Troubleshooting"
  | "Performance";

export type GuideEntry = {
  slug: string;
  title: string;
  desc: string;
  image: string;
  level: GuideLevel;
  topic: GuideTopic;
  readTime: string;
  steps: string[];
};

export const guideLibrary: GuideEntry[] = [
  {
    slug: "pc-auseinander-zusammenbauen",
    title: "PC richtig auseinander- und zusammenbauen",
    desc: "Sicher zerlegen, Komponenten prüfen und korrekt wieder zusammensetzen.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    level: "Einsteiger",
    topic: "Aufbau",
    readTime: "12 min",
    steps: [
      "PC ausschalten, Netzteil trennen und Reststrom entladen.",
      "Seitenteile öffnen und den Ausgangszustand mit Fotos dokumentieren.",
      "GPU, RAM und Laufwerke vorsichtig ausbauen.",
      "Mainboard, CPU-Kühler und Netzteil mit passendem Werkzeug lösen.",
      "Komponenten in umgekehrter Reihenfolge sauber wieder montieren.",
      "Kabel prüfen, Erststart durchführen und Temperaturen kontrollieren."
    ]
  },
  {
    slug: "pc-pflege",
    title: "PC reinigen ohne Schäden",
    desc: "Staub und Schmutz sicher entfernen für stabile Leistung und leisere Lüfter.",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80",
    level: "Einsteiger",
    topic: "Reinigung",
    readTime: "8 min",
    steps: [
      "PC herunterfahren und vom Strom trennen.",
      "Filter und Lüfter mit Druckluft in kurzen Stößen reinigen.",
      "Feine Ritzen mit antistatischem Pinsel säubern.",
      "Oberflächen mit Isopropanol und Mikrofasertuch behandeln.",
      "Alles trocknen lassen und danach erneut starten."
    ]
  },
  {
    slug: "komponentenwahl",
    title: "Komponenten richtig auswählen",
    desc: "CPU, GPU, RAM und Storage sinnvoll auf Budget und Ziel abstimmen.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    level: "Mittel",
    topic: "Aufbau",
    readTime: "10 min",
    steps: [
      "Ziel definieren: Gaming, Creator, Office oder Hybrid.",
      "GPU passend zur Auflösung und Framerate auswählen.",
      "CPU mit Blick auf Kerne, Takt und Plattform planen.",
      "RAM-Kapazität und -Takt auf Mainboard/CPU abstimmen.",
      "Netzteil mit Leistungsreserve und Effizienzklasse wählen."
    ]
  },
  {
    slug: "kabelmanagement",
    title: "Kabelmanagement für besseren Airflow",
    desc: "Ordnung im Gehäuse für bessere Temperaturen und leiseres Verhalten.",
    image:
      "https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=1200&q=80",
    level: "Mittel",
    topic: "Wartung",
    readTime: "9 min",
    steps: [
      "Nur nötige Kabel anschließen und Rest entfernen.",
      "Leitungen hinter dem Mainboard-Tray führen.",
      "Kabelbinder locker statt zu straff einsetzen.",
      "Frontpanel-Kabel bündeln und fixieren.",
      "Luftstrom final prüfen und ggf. nachjustieren."
    ]
  },
  {
    slug: "waermeleitpaste-wechseln",
    title: "Wärmeleitpaste richtig wechseln",
    desc: "Korrektes Auftragen und Montage für stabile Temperaturen.",
    image:
      "https://images.unsplash.com/photo-1527430253228-e93688616381?auto=format&fit=crop&w=1200&q=80",
    level: "Mittel",
    topic: "Wartung",
    readTime: "7 min",
    steps: [
      "Kühler lösen und alte Paste komplett entfernen.",
      "Kontaktflächen mit Isopropanol reinigen.",
      "Neue Paste mittig und sparsam auftragen.",
      "Kühler über Kreuz gleichmäßig festziehen.",
      "Temperaturen unter Last kontrollieren."
    ]
  },
  {
    slug: "bios-update-sicher",
    title: "BIOS-Update sicher durchführen",
    desc: "Risikoarm aktualisieren mit klarer Vorbereitung und Checkliste.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
    level: "Fortgeschritten",
    topic: "Wartung",
    readTime: "11 min",
    steps: [
      "Mainboard-Modell exakt bestimmen.",
      "Passende BIOS-Version vom Hersteller laden.",
      "USB-Stick FAT32 formatieren und Datei korrekt ablegen.",
      "UEFI-Update-Tool nutzen und Prozess nicht unterbrechen.",
      "Nach dem Neustart Defaults prüfen und Stabilität testen."
    ]
  },
  {
    slug: "windows-neuinstallation-clean",
    title: "Windows sauber neu installieren",
    desc: "Clean Install für stabile Systeme ohne Altlasten.",
    image:
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=1200&q=80",
    level: "Einsteiger",
    topic: "Troubleshooting",
    readTime: "14 min",
    steps: [
      "Daten sichern und Boot-Stick mit Media Tool erstellen.",
      "Boot-Reihenfolge im BIOS auf USB setzen.",
      "Systempartition sauber neu aufsetzen.",
      "Treiber in sinnvoller Reihenfolge installieren.",
      "Updates und Wiederherstellungspunkt einrichten."
    ]
  },
  {
    slug: "temperaturprobleme-loesen",
    title: "Temperaturprobleme schnell lösen",
    desc: "Typische Ursachen finden und Hitzeprobleme strukturiert beheben.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    level: "Mittel",
    topic: "Troubleshooting",
    readTime: "9 min",
    steps: [
      "Temperaturen unter Last mit Monitoring messen.",
      "Lüfterkurven und Luftstromrichtungen prüfen.",
      "Staub, Filter und Kühlerflächen reinigen.",
      "WLP-Zustand und Kühlermontage kontrollieren.",
      "Power-Limits sinnvoll einstellen."
    ]
  },
  {
    slug: "gpu-undervolting-basics",
    title: "GPU Undervolting Basics",
    desc: "Mehr Effizienz, weniger Lautstärke bei kaum Leistungsverlust.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    level: "Fortgeschritten",
    topic: "Performance",
    readTime: "13 min",
    steps: [
      "Ausgangswerte in Benchmarks dokumentieren.",
      "Spannung/Frequenz-Kurve schrittweise absenken.",
      "Nach jedem Schritt mit Stresstest prüfen.",
      "Stabile Profile speichern.",
      "Final in Games gegenprüfen."
    ]
  },
  {
    slug: "ram-xmp-expo-aktivieren",
    title: "RAM XMP/EXPO korrekt aktivieren",
    desc: "Mehr Speicherleistung mit sicherer BIOS-Konfiguration.",
    image:
      "https://images.unsplash.com/photo-1540829016269-e05670b5f6c1?auto=format&fit=crop&w=1200&q=80",
    level: "Einsteiger",
    topic: "Performance",
    readTime: "6 min",
    steps: [
      "BIOS öffnen und XMP/EXPO-Profil wählen.",
      "Takt und Timings speichern.",
      "Mit Memory-Test auf Stabilität prüfen.",
      "Bei Fehlern ein niedrigeres Profil nutzen."
    ]
  },
  {
    slug: "netzteil-richtig-dimensionieren",
    title: "Netzteil richtig dimensionieren",
    desc: "Leistung, Effizienz und Reserven passend für dein Setup.",
    image:
      "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?auto=format&fit=crop&w=1200&q=80",
    level: "Mittel",
    topic: "Aufbau",
    readTime: "8 min",
    steps: [
      "Spitzenlast für CPU/GPU realistisch abschätzen.",
      "20-30% Reserve einplanen.",
      "Auf 80-Plus und Schutzschaltungen achten.",
      "Kabelmanagement und Anschlussanzahl prüfen."
    ]
  },
  {
    slug: "luefterkurven-optimal-einstellen",
    title: "Lüfterkurven optimal einstellen",
    desc: "Leiser Idle, kontrollierte Last und keine Temperaturspitzen.",
    image:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1200&q=80",
    level: "Mittel",
    topic: "Performance",
    readTime: "9 min",
    steps: [
      "Temperaturbereiche für CPU/GPU analysieren.",
      "Kurvenpunkte in BIOS oder Software setzen.",
      "Hysterese aktivieren, um Springen zu vermeiden.",
      "Lautstärke und Temperatur im Alltag testen."
    ]
  },
  {
    slug: "ssd-upgrade-ohne-datenverlust",
    title: "SSD-Upgrade ohne Datenverlust",
    desc: "System klonen und auf schnelleren Speicher migrieren.",
    image:
      "https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=1200&q=80",
    level: "Mittel",
    topic: "Aufbau",
    readTime: "11 min",
    steps: [
      "Alte SSD prüfen und Backup erstellen.",
      "Klonsoftware vorbereiten und Ziel-SSD anschließen.",
      "Systempartition sauber klonen.",
      "Bootreihenfolge auf neue SSD umstellen.",
      "Leistung und SMART-Status kontrollieren."
    ]
  },
  {
    slug: "staubschutz-im-gehaeuse",
    title: "Staubschutz im Gehäuse verbessern",
    desc: "Weniger Verschmutzung durch Druckverhältnisse und Filterplatzierung.",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80",
    level: "Einsteiger",
    topic: "Reinigung",
    readTime: "7 min",
    steps: [
      "Filterpositionen im Gehäuse identifizieren.",
      "Positiven Airflow durch Lüfterausrichtung herstellen.",
      "Ansaugflächen regelmäßig kontrollieren.",
      "Feinfilter alle 2-4 Wochen reinigen."
    ]
  },
  {
    slug: "windows-startprobleme-fixen",
    title: "Windows-Startprobleme fixen",
    desc: "Bootfehler systematisch analysieren und beheben.",
    image:
      "https://images.unsplash.com/photo-1496171367470-9ed9a91ea931?auto=format&fit=crop&w=1200&q=80",
    level: "Fortgeschritten",
    topic: "Troubleshooting",
    readTime: "12 min",
    steps: [
      "Bootmeldungen dokumentieren und Fehlercode notieren.",
      "Automatische Reparatur starten.",
      "BCD und Dateisystem im Recovery-Modus prüfen.",
      "Bei Bedarf letzten Wiederherstellungspunkt laden."
    ]
  },
  {
    slug: "cpu-upgrade-checkliste",
    title: "CPU-Upgrade Checkliste",
    desc: "Kompatibilität, BIOS und Kühlung vor dem Umbau absichern.",
    image:
      "https://images.unsplash.com/photo-1555617981-dac3880eac6e?auto=format&fit=crop&w=1200&q=80",
    level: "Mittel",
    topic: "Aufbau",
    readTime: "8 min",
    steps: [
      "Sockel und Mainboard-Supportliste prüfen.",
      "BIOS-Version auf CPU-Kompatibilität prüfen.",
      "Kühlleistung und Netzteilreserven gegenchecken.",
      "Nach Umbau Stabilitäts- und Temperaturtest durchführen."
    ]
  },
  {
    slug: "blasenfreies-reinigen-von-rgb-panels",
    title: "Blasenfrei reinigen von RGB- und Glaspanels",
    desc: "Sauberer Look ohne Schlieren oder Mikrokratzer.",
    image:
      "https://images.unsplash.com/photo-1518773553398-650c184e0bb3?auto=format&fit=crop&w=1200&q=80",
    level: "Einsteiger",
    topic: "Reinigung",
    readTime: "5 min",
    steps: [
      "Trocken entstauben, dann leicht befeuchtetes Mikrofasertuch nutzen.",
      "Nie direkt auf Glas oder Elektronik sprühen.",
      "Mit zweitem Tuch trocken nachpolieren.",
      "Kanten und Ecken separat nacharbeiten."
    ]
  },
  {
    slug: "noise-optimierung-fuer-leise-builds",
    title: "Noise-Optimierung für leise Builds",
    desc: "Lautstärke reduzieren ohne starke Leistungseinbußen.",
    image:
      "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?auto=format&fit=crop&w=1200&q=80",
    level: "Fortgeschritten",
    topic: "Performance",
    readTime: "10 min",
    steps: [
      "Lauteste Komponenten per Monitoring identifizieren.",
      "Lüfterkurven und Pumpenprofil fein abstimmen.",
      "Undervolting und Framerate-Limits sinnvoll kombinieren.",
      "Vibrationsentkopplung und Gehäusedämmung prüfen."
    ]
  },
  {
    slug: "mainboard-fehlercodes-verstehen",
    title: "Mainboard-Fehlercodes verstehen",
    desc: "Q-LED, Beep-Codes und Debug-Displays richtig lesen.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    level: "Fortgeschritten",
    topic: "Troubleshooting",
    readTime: "9 min",
    steps: [
      "Fehlercode im Handbuch zuordnen.",
      "RAM/GPU/CPU nacheinander gegentesten.",
      "Minimal-Boot-Konfiguration aufbauen.",
      "Nach erfolgreichem POST Komponenten schrittweise ergänzen."
    ]
  },
  {
    slug: "regelmaessige-pc-wartung-plan",
    title: "Regelmäßiger PC-Wartungsplan",
    desc: "Monatliche, quartalsweise und jährliche Wartung sinnvoll strukturieren.",
    image:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1200&q=80",
    level: "Einsteiger",
    topic: "Wartung",
    readTime: "6 min",
    steps: [
      "Monatlich: Sichtprüfung und Filterkontrolle.",
      "Quartalsweise: Innenreinigung und Temperaturcheck.",
      "Halbjährlich: Lüfterlager und Kabelmanagement prüfen.",
      "Jährlich: Tiefenreinigung und Performance-Benchmark wiederholen."
    ]
  },
  {
    slug: "benchmarking-richtig-auswerten",
    title: "Benchmarking richtig auswerten",
    desc: "Ergebnisse vergleichbar messen und sinnvoll interpretieren.",
    image:
      "https://images.unsplash.com/photo-1484417894907-623942c8ee29?auto=format&fit=crop&w=1200&q=80",
    level: "Mittel",
    topic: "Performance",
    readTime: "8 min",
    steps: [
      "Gleiche Testbedingungen sicherstellen.",
      "Mehrere Durchläufe durchführen und Mittelwert bilden.",
      "Frametimes statt nur FPS betrachten.",
      "Temperatur- und Taktverhalten parallel protokollieren."
    ]
  },
  {
    slug: "cpu-overclocking-grundlagen",
    title: "CPU Overclocking Grundlagen",
    desc: "Taktsteigerung sicher testen, Stabilität prüfen und Temperaturen im Griff behalten.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    level: "Fortgeschritten",
    topic: "Performance",
    readTime: "14 min",
    steps: [
      "Ausgangswerte für Temperatur, Spannung und Benchmark-Leistung dokumentieren.",
      "Multiplikator in kleinen Schritten erhöhen und jede Änderung testen.",
      "Spannung nur moderat anheben und sichere Grenzen des Herstellers beachten.",
      "Nach jedem Schritt Stresstest für Stabilität und Temperatur durchführen.",
      "Final stabile Werte als Profil speichern und im Alltag validieren."
    ]
  }
];

export function getGuideBySlug(slug: string) {
  return guideLibrary.find((guide) => guide.slug === slug);
}
