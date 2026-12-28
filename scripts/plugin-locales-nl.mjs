import { existsSync, readFileSync, writeFileSync } from "node:fs";

function addDutch(plugin, messages) {
	const file = new URL(`../packages/plugin-${plugin}/src/strings.json`, import.meta.url);
	if (!existsSync(file)) return;
	const strings = JSON.parse(readFileSync(file, "utf8"));
	strings.nl = { ...messages, ...strings.nl };
	const updated = JSON.stringify(strings, null, "\t") + "\n";
	if (readFileSync(file, "utf8") !== updated) writeFileSync(file, updated);
}

addDutch("email-client", {
		title: "E-mailaccounts",
		intro: "Koppel Gmail of een ander account. Je leest de berichten hier en de originele berichten blijven bij je provider.",
		add: "Account toevoegen", provider: "Provider", other: "Andere provider (IMAP/SMTP)",
		email: "E-mailadres", password: "App-wachtwoord",
		passwordHint: "Bij de meeste providers maak je in de accountinstellingen een apart wachtwoord voor deze app.",
		name: "Afzendernaam (optioneel)", username: "Gebruikersnaam (als die afwijkt van je e-mailadres)",
		incoming: "Inkomende mail (IMAP)", outgoing: "Uitgaande mail (SMTP)", host: "Server",
		port: "Poort", security: "Beveiliging", connect: "Koppelen", connecting: "Bezig met koppelen…",
		every: "Elke {n} minuten controleren op nieuwe mail", interval: "Controleren op nieuwe mail",
		checkNow: "Nu controleren", remove: "Verwijderen", removing: "Bezig met verwijderen…",
		removeTitle: "{email} verwijderen?", removeText: "De lokale kopie wordt verwijderd. Je mail blijft bij je provider.",
		never: "Nog niet gecontroleerd", lastChecked: "Laatst gecontroleerd op {when}",
		manage: "E-mailaccounts", default: "Standaard", defaultDomain: "Standaard ({domain})",
		missingKey: "De beheerder moet MAILFLARE_ENCRYPTION_KEY instellen op de server.",
		missingDatabase: "De beheerder moet de database bijwerken via Beheer → Overzicht.",
		invalidKey: "MAILFLARE_ENCRYPTION_KEY moet minstens 16 tekens bevatten.",
});

addDutch("calls-cloudflare", {
	"join.title": "Deelnemen aan het gesprek", "join.name": "Je naam",
	"join.namePlaceholder": "Welke naam zien de anderen?", "join.button": "Deelnemen",
	"join.joining": "Verbinding maken…", "join.invalid": "Deze link is ongeldig. Vraag de organisator om een nieuwe link.",
	"join.failed": "Het gesprek kon niet starten. Probeer het straks opnieuw.",
	"join.hint": "Je browser vraagt toestemming voor je camera en microfoon.",
	"join.left": "Je hebt het gesprek verlaten", "join.rejoin": "Opnieuw deelnemen",
	"join.lastOut": "Je was de laatste deelnemer. De ruimte wordt verwijderd…",
	"join.deleteFailed": "De ruimte kon niet worden verwijderd. Probeer het opnieuw.",
	"settings.title": "Cloudflare-app", "settings.help": "Gesprekken verlopen via RealtimeKit in je Cloudflare-account. Kies een app of maak er een aan.",
	"settings.choose": "App", "settings.none": "Geen app gekozen", "settings.create": "Nieuwe app maken",
	"settings.name": "Naam van de nieuwe app", "settings.namePlaceholder": "Mailflare",
	"settings.createButton": "App maken", "settings.creating": "App maken…", "settings.saved": "Opgeslagen.",
	"settings.fromEnv": "CF_VIDEO_APP_ID bepaalt de app. Verwijder deze variabele om hier een app te kiezen.",
	"settings.loading": "Apps zoeken…",
});
