// ===== Firebase-Konfiguration für ToBeReadomizer =====
// Werte eintragen aus: Firebase Console → Zahnradsymbol (Projekteinstellungen)
//   → "Ihre Apps" → Web-App → SDK-Setup und Konfiguration → Config
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyA0LiqYs6S8Fxmqqi676QtYRPX40Wc6iYQ",
  authDomain: "brandom-c47de.firebaseapp.com",
  projectId: "brandom-c47de",
  appId: "1:288640957614:web:75eb351660bf0342bb013f",
  // Optional: nur diese E-Mail-Adressen dürfen Bücher anlegen/ändern (leer = alle eingeloggten Google-Nutzer)
  allowedEmails: ["simon.walk78@gmail.com"],
  // Optional: reine Leser – diese E-Mail-Adressen sehen nach dem Login nur den Bereich „Gelesen“
  // (mit Würfelfunktion und Sternebewertung, ohne Hinzufügen/Bearbeiten/Löschen).
  // Wichtig: In den Firestore-Regeln muss diesen Nutzern Lesezugriff auf „library-public“ gegeben werden.
  // Die eigentlichen Sammlungen (books, tags, settings) bleiben für Leser gesperrt.
  readerEmails: ["s.walk@solidwhite.de"],
  // Optional: Gemini-API-Schlüssel für die KI-Cover-Erkennung.
  // Der Schlüssel wird bevorzugt aus Firestore (settings/ai) geladen – nur für allowedEmails lesbar.
  // Dieses Feld dient nur als Ausweichoption (nicht empfohlen, da öffentlich sichtbar).
  // Kostenlos erstellen: https://aistudio.google.com/apikey
  aiApiKey: ""
};
