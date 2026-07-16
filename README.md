# idiyappam.lk - Fresh Sri Lankan String Hopper Delivery

A complete, production-ready, responsive, lightweight one-page website designed and built for **idiyappam.lk** based in Dewinuwara, Matara, Sri Lanka.

This website displays meal packages and directs customers directly to WhatsApp to complete their orders.

## Project Structure

```
idiyappam.lk/
├── index.html                  # Main website structure & SEO configuration
├── css/
│   └── styles.css              # Custom styling, fonts, and responsiveness
├── js/
│   └── app.js                  # Dynamic card loading, menu actions & configurations
└── assets/
    └── images/                 # All website food photographs and logo
        ├── logo.png
        ├── hero-meal.webp
        ├── pol-sambol.webp
        ├── dhal-meal.webp
        ├── chicken-meal.webp
        ├── family-meal.webp
        ├── office-meal.webp
        ├── bulk-orders.webp
        └── about-meal.webp
```

---

## How to Preview the Website Locally

You can preview this website locally in your web browser by following any of these options:

### Option 1: Double-Click
Simply navigate to the project directory and double-click the `index.html` file to open it in your default browser.

### Option 2: Live Server (Recommended)
If using VS Code, install the **Live Server** extension. Right-click on `index.html` and select **"Open with Live Server"**. This will start a local development server at `http://127.0.0.1:5500`.

### Option 3: Command Line Server
Alternatively, you can run a simple server from your terminal inside the `idiyappam.lk` directory:
- **Python 3**: `python -m http.server 8000` (Visit `http://localhost:8000`)
- **NodeJS/npm**: `npx serve` (Visit `http://localhost:3000` or the port shown)

---

## How to Customize the Website

All core settings and meal packages are centralized in `js/app.js`, making modifications extremely simple without needing to edit the HTML file.

### 1. Update the WhatsApp Number and Telephones
Open [js/app.js](file:///c:/Users/Urvashi/Desktop/idiyappam.lk%20web/idiyappam.lk/js/app.js) and modify the values in the `CONFIG` object at the very top:
```javascript
const CONFIG = {
  whatsappNumber: "94729996800",       // Format: Country code without '+' or spaces
  whatsappDisplay: "072 999 6800",     // Format: As displayed on the website
  // ...
};
```
*Note: The canonical structured schema data in `index.html` also lists this telephone. If you change it, be sure to update the `"telephone": "+94729996800"` inside the `<script type="application/ld+json">` tag in [index.html](file:///c:/Users/Urvashi/Desktop/idiyappam.lk%20web/idiyappam.lk/index.html).*

### 2. Update Social Media Links
Modify these keys in the `CONFIG` object in [js/app.js](file:///c:/Users/Urvashi/Desktop/idiyappam.lk%20web/idiyappam.lk/js/app.js):
```javascript
  facebookUrl: "https://www.facebook.com/idiyappam.lk",
  tiktokUrl: "https://www.tiktok.com/@youraccount",  // Add your TikTok URL here
  instagramUrl: "https://www.instagram.com/youraccount", // Add your Instagram URL here
```
*Note: If `tiktokUrl` or `instagramUrl` are left blank (`""`), the icons will automatically be styled as placeholders indicating "coming soon" on the live site.*

### 3. Change Meal Names, Prices, and Descriptions
Locate the `MEAL_PACKAGES` array inside [js/app.js](file:///c:/Users/Urvashi/Desktop/idiyappam.lk%20web/idiyappam.lk/js/app.js). You can edit the parameters of any object:
```javascript
  {
    id: "pol-sambol",
    name: "String Hoppers with Pol Sambol",  // Edit meal name here
    tag: "Popular",                          // Edit badge tag here (or set to "" to hide)
    description: "16 fresh string hoppers served with homemade pol sambol.", // Edit description
    price: "LKR 150",                        // Edit price
    image: "assets/images/pol-sambol.webp"    // Edit image path
  }
```

### 4. Replace Photographs
Simply replace the image files in the `assets/images/` directory with your official photography. To keep loading times fast, it is highly recommended to:
1. Crop photos to a **16:9** aspect ratio (e.g., `800x450` pixels) for the meal cards.
2. Compress and save them in `.webp` format.
3. Keep the file names exactly the same as below, or change the `image` path inside the `MEAL_PACKAGES` array in `app.js`.

---

## How to Publish the Website

Since this is a static website, you can host it for free or at a very low cost using modern cloud hosting platforms or traditional cPanel servers.

### Option 1: Publishing on Netlify (Easiest & Free)
1. Sign up for a free account at [Netlify](https://www.netlify.com/).
2. Go to your Netlify dashboard and click **"Add new site"** -> **"Deploy manually"**.
3. Drag and drop the folder containing your project files (the folder containing `index.html`, `css/`, `js/`, and `assets/`) into the upload zone.
4. Netlify will deploy your site instantly and provide a temporary URL (e.g. `https://random-name.netlify.app`).
5. Go to **Domain Settings** to connect your custom domain (`idiyappam.lk`).

### Option 2: Publishing on cPanel Hosting (Traditional cPanel)
1. Log in to your hosting cPanel account.
2. Open the **File Manager** and navigate to your domain's root directory (usually `public_html`).
3. Click **Upload** and upload the `idiyappam.lk-website.zip` file (which contains all project files).
4. Select the uploaded ZIP file in File Manager, right-click, and choose **Extract**.
5. Ensure the extracted files (such as `index.html`) are in the root directory and not nested inside a subfolder.
6. Verify your site is live by visiting `https://idiyappam.lk`.
