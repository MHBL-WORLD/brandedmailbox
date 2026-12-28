<div align="center">

# BrandedMailbox

Lees en verstuur e-mail met je bestaande adres. Beheer ook je agenda, contacten en bestanden.

[![Licentie AGPL-3.0](https://img.shields.io/badge/licentie-AGPL--3.0-blue)](LICENSE)
[![Nederlands](https://img.shields.io/badge/standaardtaal-Nederlands-orange)](docs/localization.md)

[Mail koppelen](#je-mail-koppelen) · [Zelf installeren](#zelf-installeren) · [Documentatie](docs/README.md)

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="screenshots/1.png">
  <img src="docs/postvak.gif" alt="Korte demonstratie van de oorspronkelijke Mailflare-interface" width="600">
</picture>

[Stilstaand beeld van het postvak](screenshots/1.png) · [Volledige oorspronkelijke demo](docs/demo.mp4)

</div>

## Je mail koppelen

1. Log in met het account dat je van de beheerder hebt gekregen.
2. Open het accountmenu en kies **Nog een account toevoegen**.
3. Kies Gmail of **Andere provider (IMAP/SMTP)**. Vul je e-mailadres en het app-wachtwoord van je provider in. Vul zo nodig de servernamen, poorten en beveiligingsinstellingen van je provider in.
4. Kies **Koppelen**. Controleer of je berichten ziet voordat je mail verstuurt.

Je provider bewaart het origineel. De installatie bewaart een gedeeltelijke kopie en versleutelt de inloggegevens. Berichten die je verplaatst of verwijdert kunnen ook bij je provider veranderen. Gebruik alleen een installatie waarvan je de beheerder vertrouwt.

```mermaid
flowchart LR
  A[Je mailprovider] -->|IMAP| B[BrandedMailbox]
  B -->|SMTP| A
  B --> C[Privéopslag en database]
```

## Zelf installeren

Gebruik Node.js 24 en npm. Bouw de Vercel-versie vanuit de hoofdmap.

```bash
git clone https://github.com/MHBL-WORLD/brandedmailbox.git
cd brandedmailbox
npm ci
npm run build:vercel
```

Koppel op Vercel een eigen PostgreSQL-database en een **privé** Blob-store. Stel vóór publicatie drie verschillende willekeurige geheimen in. Bewaar ze buiten Git.

- `CRON_SECRET` beschermt de geplande taken.
- `MAILFLARE_ENCRYPTION_KEY` versleutelt de mailwachtwoorden. Bewaar een veilige reservekopie. Bij verlies moet iedereen opnieuw koppelen.
- `BRANDEDMAILBOX_SETUP_CODE` beschermt de eerste registratie. Zonder deze variabele kan de eerste bezoeker beheerder worden.

Open na het deployen `/setup`. Maak het beheerdersaccount aan met een eigen hersteladres. Volg de [Vercel-handleiding](docs/deploy-vercel.md) voor de planning en de [providerinstellingen](docs/providers.md) voor mail op je eigen domein.

<details><summary>Moet ik mijn domein verhuizen?</summary>

Voor een bestaand IMAP/SMTP-account hoef je de MX-records niet te wijzigen. Voor nieuwe mailboxen op een eigen domein moet je de bezorging apart instellen.

</details>

<details><summary>Werkt elk e-mailadres?</summary>

De provider moet IMAP en SMTP met een wachtwoord of app-wachtwoord toestaan. Accounts die uitsluitend OAuth vereisen werken niet via dit formulier.

</details>

## Herkomst en licentie

Nederlandse bewerking door MHBL-WORLD van [Mailflare](https://github.com/coworkinc/mailflare), voorheen hieunc229/mailflare. De oorspronkelijke auteurs behouden hun rechten. Zie de [AGPL-3.0-licentie](LICENSE), [oorspronkelijke Engelstalige handleiding](README.en.md) en [afspraken over toegankelijkheid](ACCESSIBILITY.md).

## Jason Mohab-Ali

[Jason Mohab-Ali](https://jasonmohabali.nl) · [AI Buildprint](https://aibuildprint.nl/gratis)

<a href="https://jasonmohabali.nl"><img src="https://raw.githubusercontent.com/Jasonmohab-ali/prestige-player/607fd13d7d69bc4576694534371384b7b82c5b64/docs/images/buttons/website.gif" height="44" alt="Website of Jason Mohab-Ali"></a>
<a href="https://www.youtube.com/@jasonmohabali"><img src="https://raw.githubusercontent.com/Jasonmohab-ali/prestige-player/607fd13d7d69bc4576694534371384b7b82c5b64/docs/images/buttons/youtube.gif" height="44" alt="YouTube"></a>
<a href="https://www.instagram.com/jasonmohabali/"><img src="https://raw.githubusercontent.com/Jasonmohab-ali/prestige-player/607fd13d7d69bc4576694534371384b7b82c5b64/docs/images/buttons/instagram.gif" height="44" alt="Instagram"></a>
<a href="https://www.linkedin.com/in/jasonmohab-ali/"><img src="https://raw.githubusercontent.com/Jasonmohab-ali/prestige-player/607fd13d7d69bc4576694534371384b7b82c5b64/docs/images/buttons/linkedin.gif" height="44" alt="LinkedIn"></a>
<a href="https://www.tiktok.com/@jason.mohabali"><img src="https://raw.githubusercontent.com/Jasonmohab-ali/prestige-player/607fd13d7d69bc4576694534371384b7b82c5b64/docs/images/buttons/tiktok.gif" height="44" alt="TikTok"></a>
<a href="https://www.threads.com/@jasonmohabali"><img src="https://raw.githubusercontent.com/Jasonmohab-ali/prestige-player/607fd13d7d69bc4576694534371384b7b82c5b64/docs/images/buttons/threads.gif" height="44" alt="Threads"></a>
<a href="https://aibuildprint.nl"><img src="https://raw.githubusercontent.com/Jasonmohab-ali/prestige-player/607fd13d7d69bc4576694534371384b7b82c5b64/docs/images/buttons/ai-buildprint.gif" height="44" alt="AI Buildprint"></a>
<a href="https://github.com/MHBL-WORLD/brandedmailbox"><img src="https://raw.githubusercontent.com/Jasonmohab-ali/prestige-player/607fd13d7d69bc4576694534371384b7b82c5b64/docs/images/buttons/star.gif" height="44" alt="Star this project on GitHub"></a>

[Prestige Player · MIT](https://github.com/Jasonmohab-ali/prestige-player/blob/607fd13d7d69bc4576694534371384b7b82c5b64/LICENSE)

<!-- jason-projects:start -->

## Meer projecten van Jason Mohab-Ali

| [AI Buildprint](https://aibuildprint.nl) | [Prestige Player](https://github.com/Jasonmohab-ali/prestige-player) |
| :---: | :---: |
| <a href="https://aibuildprint.nl"><picture><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/ai-buildprint.png"><img src="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/ai-buildprint.gif" alt="Volg een offerteaanvraag van invoer via controle naar resultaat." width="420"></picture></a> | <a href="https://github.com/Jasonmohab-ali/prestige-player"><picture><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/prestige-player.png"><img src="https://raw.githubusercontent.com/Jasonmohab-ali/prestige-player/1c5632268c1dbc83f652e33fc093d13f0b641ff3/docs/images/demo.gif" alt="Zoek een woord in de ondertiteling, kies een hoofdstuk en wissel van spelerstijl." width="420"></picture></a> |

| [AI Buildprint Studio](https://studio.aibuildprint.nl) | [AI Buildprint Agent](https://agent.aibuildprint.nl) |
| :---: | :---: |
| <a href="https://studio.aibuildprint.nl"><picture><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/studio.png"><img src="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/studio.gif" alt="Kies een offertetool en bekijk de voorbeeldapps van Studio." width="420"></picture></a> | <a href="https://agent.aibuildprint.nl"><picture><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/agent.png"><img src="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/agent.gif" alt="Wissel tussen een conceptmail, een afspraak en een offerte." width="420"></picture></a> |

| [AI Buildprint MCP’s](https://aibuildprint.nl/gratis/mcp) | [Jason Mohab-Ali](https://jasonmohabali.nl) |
| :---: | :---: |
| <a href="https://aibuildprint.nl/gratis/mcp"><picture><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/mcp.png"><img src="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/mcp.gif" alt="Bekijk de uitleg over MCP-servers en de verwijzing naar Notion." width="420"></picture></a> | <a href="https://jasonmohabali.nl"><picture><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/jason.png"><img src="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/jason.gif" alt="Open de menu’s Software en Cases op de website van Jason." width="420"></picture></a> |

| [Servicedesk](https://jasonmohabali.dev) | [SEOs.studio](https://seos.studio) |
| :---: | :---: |
| <a href="https://jasonmohabali.dev"><picture><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/servicedesk.png"><img src="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/servicedesk.gif" alt="Kies automatisering en bekijk de vraag over de gewenste startdatum." width="420"></picture></a> | <a href="https://seos.studio"><picture><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/seos.png"><img src="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/seos.gif" alt="Bekijk de voorbeeldscore van een homepage en de bijbehorende controles." width="420"></picture></a> |

| [FirstReply.nl](https://firstreply.nl) | [1Creation.app](https://1creation.app) |
| :---: | :---: |
| <a href="https://firstreply.nl"><picture><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/firstreply.png"><img src="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/firstreply.gif" alt="Bekijk de voorbeeldinbox met gesprekken en klantgegevens." width="420"></picture></a> | <a href="https://1creation.app"><picture><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/1creation.png"><img src="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/1creation.gif" alt="Bekijk de voorbeeldpagina en de onderdelen van de werkruimte." width="420"></picture></a> |

[Prestige Player](https://github.com/Jasonmohab-ali/prestige-player) · [Big Buck Bunny](https://peach.blender.org/) © Blender Foundation · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)

<!-- jason-projects:end -->
