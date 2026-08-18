# BD Field Collector / Coletor de Campo BD

Bilingual (English + Brazilian Portuguese) offline-first field data collection tool for BD teams.

## Quick Start / In&iacute;cio R&aacute;pido

### Option 1: Direct file open
Open `index.html` in any browser.

### Option 2: Deploy to GitHub Pages (recommended)
1. Create a new GitHub repository
2. Upload `index.html` to the repo
3. Go to Settings > Pages
4. Source: Deploy from branch, select `main` branch, `/root` folder
5. Wait 1-2 minutes, your app will be live at `https://<username>.github.io/<repo>/`

### Option 3: Mobile usage / Uso no celular
1. Deploy to any HTTPS URL
2. BD opens in mobile browser
3. Add to Home Screen (iOS: Safari Share > Add to Home Screen; Android: Browser menu > Add to Home Screen)

## Features / Recursos

- **Auto GPS** + reverse geocoding (OpenStreetMap)
- **Manual GPS editing** - BD can adjust coordinates if auto-location is inaccurate
- **Photo capture** (up to 5, auto-compressed)
- **Offline-first** - IndexedDB local storage, auto-sync when online
- **Map view** - all collection points on interactive map, color-coded by merchant type
- **CSV/JSON export**
- **Optional Google Sheets sync**

## Merchant Types / Tipos de Merchante

| Code | Description |
|------|-------------|
| KA | Key Account |
| CKA | Conditional Key Account |
| SME-A | Small-Medium Enterprise A |
| SME-B | Small-Medium Enterprise B |
| Long Tail | Long Tail merchants |

## Google Sheets Sync Setup (Optional)

1. Create a new Google Sheet
2. Extensions > Apps Script
3. Paste content from `google-apps-script.js`
4. Deploy > New deployment > Web app
5. Execute as: Me, Access: Anyone
6. Copy the URL, paste into app Settings

Data syncs to Google Sheet automatically. Photos saved to Google Drive.
