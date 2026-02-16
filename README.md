# Project1 Mobile App

Expo (React Native) app with a clear file structure and stack navigation.

## File structure

```
Project1/
├── App.js                 # Entry: navigation container + stack
├── app.json               # Expo config
├── package.json
├── babel.config.js
└── src/
    ├── screens/           # Screen components
    │   ├── HomeScreen.js
    │   └── DetailsScreen.js
    ├── components/         # Reusable UI components
    ├── navigation/        # Extra navigators (tabs, etc.)
    ├── assets/            # Images, fonts
    ├── constants/         # Theme, config
    └── utils/             # Helpers
```

## Run the app

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the dev server**

   ```bash
   npm start
   ```

3. **Open on a device or simulator**

   - **Phone:** Install “Expo Go” (iOS/Android), then scan the QR code from the terminal.
   - **Android emulator:** Press `a` in the terminal after `npm start`.
   - **iOS simulator (Mac only):** Press `i` in the terminal after `npm start`.
   - **Web:** Press `w` in the terminal to open in the browser.

## Scripts

| Command     | Description              |
|------------|--------------------------|
| `npm start` | Start Expo dev server   |
| `npm run android` | Start and open on Android |
| `npm run ios`     | Start and open on iOS   |
| `npm run web`     | Start and open in browser |
| `npm run build:web` | Build production web (output in `dist/`) |

---

## Make the website public for friends

You can share the app in two ways:

### Option 1: Quick share (temporary link)

While the dev server is running, expose it with a tunnel so anyone with the link can open it:

1. Install a tunnel tool once (e.g. [localtunnel](https://localtunnel.github.io/www/)):
   ```bash
   npm install -g localtunnel
   ```

2. In one terminal, start the web app:
   ```bash
   npm run web
   ```
   Keep it running (default: http://localhost:8081).

3. In another terminal, create a tunnel to port 8081:
   ```bash
   lt --port 8081
   ```
   You’ll get a URL like `https://something.loca.lt`. Share that with friends.

**Note:** The URL stops working when you close the tunnel or the dev server. Your computer must stay on and connected to the internet.

---

### Option 2: Permanent public URL (recommended)

Build the app and deploy the `dist` folder to a free host. You get a permanent link (e.g. `https://your-app.vercel.app`).

**Step 1 – Build the web app**

```bash
npm run build:web
```

This creates a `dist` folder with the production site.

**Step 2 – Deploy to a host**

| Service | Free tier | What to do |
|--------|-----------|------------|
| **[Vercel](https://vercel.com)** | Yes | Sign up → New Project → Import or drag `dist` → Deploy. You get `https://project1-xxx.vercel.app`. |
| **[Netlify](https://netlify.com)** | Yes | Sign up → “Add new site” → Drag the `dist` folder. You get `https://random-name.netlify.app`. |
| **[Cloudflare Pages](https://pages.cloudflare.com)** | Yes | Sign up → Create project → Upload `dist` (or connect Git and set build: `npm run build:web`, output: `dist`). |

**If you use Git (GitHub/GitLab):**  
Connect the repo to Vercel/Netlify/Cloudflare and set:

- **Build command:** `npm run build:web`
- **Output / publish directory:** `dist`
- **Install command:** `npm install`

Then every push can auto-deploy and your friends can always use the same link.
