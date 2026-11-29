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
  // Optional: Gemini-API-Schlüssel für die KI-Cover-Erkennung
  // Kostenlos erstellen unter https://aistudio.google.com/apikey (Hinweis: Der Schlüssel ist auf der
  // öffentlichen Seite für Besucher sichtbar – in Google Cloud unter "Anmeldedaten" nur die
  // "Generative Language API" erlauben, um Missbrauch zu begrenzen)
  aiApiKey: ""
};
