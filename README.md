# 🌸 ANIMOST LK SCRAPER 🌸

<p align="center">
  <img src="https://files.catbox.moe/nhkzie.png" alt="Animost LK Anime" width="380"/>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Vibe-Otaku%20%2F%20Anime-ff3f56?style=for-the-badge&logo=anime" alt="Anime Badge"/>
  <img src="https://img.shields.io/badge/Developer-Lord%20Indumina-ffb3c1?style=for-the-badge&logo=github" alt="Dev Badge"/>
  <img src="https://img.shields.io/badge/Platform-Vercel-000000?style=for-the-badge&logo=vercel" alt="Vercel Badge"/>
  <img src="https://img.shields.io/badge/API-Free%20To%20Use-ff69b4?style=for-the-badge" alt="Free API Badge"/>
</p>

<p align="center">
  <a href="https://whatsapp.com/channel/0029VbEU6yMJP20vycTqXB41">
    <img src="https://img.shields.io/badge/WhatsApp-Follow%20My%20Channel-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="WhatsApp Channel"/>
  </a>
  <a href="https://github.com/shashendraindumina44-gif">
    <img src="https://img.shields.io/badge/【entity-GitHub¦canonical_name=GitHub】-shashendraindumina44--gif-181717?style=for-the-badge&logo=【entity-github¦canonical_name=GitHub】" alt="【entity-GitHub¦canonical_name=GitHub】"/>
  </a>
</p>

<p align="center">
  <b>A lightning-fast, real-time Node.js Web Scraper and REST API designed to instantly extract anime posts and direct download links (1080p, 720p, SUB/DUB) from the Animost LK platform. Wrapped in a premium Otaku-themed web interface! 🚀</b>
</p>

<p align="center">
  <a href="#-preview-video">🎬 Preview</a> •
  <a href="#-features">🍱 Features</a> •
  <a href="#-developer-api-endpoint">📡 API</a> •
  <a href="#-developer">👑 Developer</a> •
  <a href="#-support--follow">💖 Follow</a>
</p>

---

## 🎬 PREVIEW VIDEO

<div align="center">

<video src="https://files.catbox.moe/ua582v.mp4" controls autoplay muted loop playsinline width="720"></video>

<br/>

<a href="https://files.catbox.moe/ua582v.mp4">
  <img src="https://files.catbox.moe/nhkzie.png" alt="Watch Animost LK Scraper Preview Video" width="720"/>
</a>

<br/>

<b>▶️ If the video does not autoplay, click the image above to watch it.</b>

</div>

---

## 🍱 FEATURES

- 🌸 **Real Japanese Anime Theme UI:** Immersive frontend experience designed with a premium Sakura Pink and Deep Indigo Otaku aesthetic.
- ⚡ **Lightning Fast API:** Optimized backend powered by Express.js and Cheerio for real-time, high-speed data scraping.
- 🔎 **Anime Search:** Search anime posts instantly using a simple keyword query.
- 🎞️ **Direct Download Links:** Extract direct download links in **1080p** and **720p**, with **SUB / DUB** options where available.
- ⚙ **Developer Friendly Panel:** Embedded live API documentation display panel with a one-click "Copy URL" feature for seamless integration into WhatsApp bots or applications.
- 🤖 **Bot Friendly:** Easy to integrate into WhatsApp Bots, Telegram Bots, and Web Applications.
- 🆓 **Free Scraper API:** Free to use for developers. Please keep the credit and follow the channel.
- 🔒 **Ultimate Source Code Protection:** Heavy client-side security blocking Inspect Element, F12, Right-Click, and source code shortcuts (`Ctrl+Shift+I`, `Ctrl+U`), paired with an anti-steal script that auto-crashes the page if DevTools are forced open.
- 📱 **Fully Responsive:** Beautifully structured layout that scales perfectly across Mobile, Tablet, and Desktop screens.

---

## 🛠 TECH STACK

<p align="left">
  <img src="https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node"/>
  <img src="https://img.shields.io/badge/Express.js-000000?style=flat-square&logo=express&logoColor=white" alt="Express"/>
  <img src="https://img.shields.io/badge/Cheerio-E87A24?style=flat-square&logo=cheerio&logoColor=white" alt="Cheerio"/>
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JS"/>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML"/>
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS"/>
  <img src="https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white" alt="Vercel"/>
</p>

---

## 📡 DEVELOPER API ENDPOINT

Easily integrate this API endpoint directly into your custom WhatsApp Bots, Telegram Bots, or Web Applications.

### 🔎 Get Search Results

- **Method:** `GET`
- **Endpoint:** `/api/search`
- **Query Parameter:** `q` (The target anime keyword)

#### 📝 Example Request

```http
GET https://animost.zone.id/api/search?q=naruto
```

#### 📦 Example Response

```json
{
  "status": true,
  "creator": "Lord Indumina",
  "query": "naruto",
  "results": [
    {
      "title": "Naruto",
      "url": "https://example.com/anime/naruto",
      "image": "https://example.com/image.jpg",
      "download": {
        "1080p": "https://example.com/download/1080p",
        "720p": "https://example.com/download/720p"
      }
    }
  ]
}
```

> Example response only. Actual fields may vary by result.

#### 💻 JavaScript Usage

```js
const query = "naruto";
const res = await fetch(
  `https://animost.zone.id/api/search?q=${encodeURIComponent(query)}`
);
const data = await res.json();

console.log(data);
```

---

## 👑 DEVELOPER

<p align="center">
  <img src="https://files.catbox.moe/nhkzie.png" alt="Lord Indumina" width="180"/>
</p>

| 👤 Info | 🌸 Details |
| --- | --- |
| **Name** | **Lord Indumina** |
| **From** | Sri Lanka 🇱🇰 |
| **Role** | Young student developer |
| **Education** | Recently finished O/L exams |
| **Dream** | Software Engineer / AI Builder |
| **【entity-GitHub¦canonical_name=GitHub】** | [shashendraindumina44-gif](https://github.com/shashendraindumina44-gif) |
| **WhatsApp Channel** | [Follow my channel](https://whatsapp.com/channel/0029VbEU6yMJP20vycTqXB41) |

<p align="center">
  <b>🌸 Building free tools, scrapers and bots for everyone 💫</b>
</p>

---

## 🆓 FREE TO USE

This is a **free scraper API** for developers.

- ✅ Free to use in your bots and projects
- ✅ Credit **Lord Indumina** when you use it
- ✅ Follow the WhatsApp channel for more free codes
- ❌ Please do not remove the credit
- ❌ Please do not sell this free API as your own

---

## 💖 SUPPORT & FOLLOW

<p align="center">
  <b>🌸 Please follow my WhatsApp channel for more free scrapers, bots and codes 💫</b>
</p>

<p align="center">
  <a href="https://whatsapp.com/channel/0029VbEU6yMJP20vycTqXB41">
    <img src="https://img.shields.io/badge/WhatsApp-Follow%20Please-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="Follow WhatsApp Channel"/>
  </a>
</p>

<p align="center">
  <a href="https://whatsapp.com/channel/0029VbEU6yMJP20vycTqXB41">https://whatsapp.com/channel/0029VbEU6yMJP20vycTqXB41</a>
</p>

---

## ⚠️ DISCLAIMER

This project is made for educational and development purposes only. All anime names, images and content belong to their respective owners. This API does not host any files.

---

<p align="center">
  <b>🌸 Made with 💖 by Lord Indumina in Sri Lanka 🇱🇰 🌸</b>
</p>

<p align="center">
  <i>Arigatou for visiting my repository (˶ᵔᵕᵔ˶)</i>
</p>
