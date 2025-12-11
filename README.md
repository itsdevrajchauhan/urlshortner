

## 🚀 Project overview

Simple URL shortener API that:

* Creates short aliases for long URLs
* Redirects short links to the original URL
* Tracks basic click analytics (timestamp, referrer, user-agent, ip optional)
* Supports optional custom aliases and expiration

---

## 🗂️ Project structure

```
linkshortner/                     # project root
├─ controllers/
│  └─ url.js                       # controller: create, redirect, analytics
├─ models/
│  └─ url.js                       # Mongoose schema for URL + analytics
├─ routes/
│  └─ url.js                       # Express routes
├─ node_modules/
├─ .gitignore
├─ .gitattributes
├─ connect.js                      # MongoDB connection helper
├─ index.js                        # App entry point (Express)
├─ package.json
├─ package-lock.json
└─ playground-9.mongodb.js         # (notes/playground queries)
```


---

## 🧰 Tech stack

* Node.js + Express
* MongoDB + Mongoose
* shortid or nanoid (or custom Base62 generator) for `shortId`
* dotenv for env config

---

## 🔧 Prerequisites

* Node.js v16+ (v18 recommended)
* npm or yarn
* MongoDB (Atlas or local)

---

## ⚙️ Install & run (development)

```bash
# clone repo
git clone https://github.com/itsdevrajchauhan/linkshortner.git
cd linkshortner

# install
git init
npm install

# create .env
cp .env.example .env
# edit .env with MONGO_URI, BASE_URL, PORT, DEFAULT_SHORT_LENGTH

# run in dev mode (nodemon)
npm run dev or npm start

# or
node index.js
```

---

## 🔐 .gitignore (recommended)

Add these lines to `.gitignore` to avoid committing node_modules and environment files:

```
node_modules/
.env
.DS_Store
npm-debug.log
yarn-error.log
```

---

## 📄 Environment variables (`.env`)

```
PORT=8000
MONGO_URI=mongodb://localhost:27017/linkshortner
BASE_URL=http://localhost:8000
DEFAULT_SHORT_LENGTH=7
```

---

## 📦 API Endpoints (examples)

> Replace `BASE_URL` with the value from your `.env` (e.g. `http://localhost:8000`).

### 1) Create new short URL

**POST** `/url`

Request JSON:

```json
{
  "longUrl": "https://www.example.com/some/long/path",
  "customAlias": "myalias",   // optional
  "expireAt": "2026-01-01T00:00:00.000Z" // optional
}
```

Success (201):

```json
{
  "shortId": "a1b2C3d",
  "shortUrl": "http://localhost:8000/a1b2C3d",
  "longUrl": "https://www.example.com/some/long/path"
}
```

Errors:

* `400` Bad request (missing longUrl or invalid URL)
* `409` Conflict (customAlias already taken)

### 2) Redirect short URL

**GET** `/:shortId`

* Redirects (302) to `longUrl` and creates an analytics event (timestamp, referrer, ua, ip) and increments the click counter.

### 3) Get analytics for a short link

**GET** `/analytics/:shortId`

Response example:

```json
{
  "shortId":"a1b2C3d",
  "longUrl":"https://www.example.com/...",
  "clicks": 12,
  "events": [
    {"ts":"2025-12-08T12:00:00Z","referrer":"https://google.com","ua":"...","ip":"::1"}
  ]
}
```

### 4) Delete short URL (optional, protect with auth)

**DELETE** `/url/:shortId`

---

## 🧾 Database (Mongoose) — brief

A simple `Url` schema used in the tutorial might look like:

```js
const UrlSchema = new mongoose.Schema({
  shortId: { type: String, unique: true },
  longUrl: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  expireAt: { type: Date },
  clicks: { type: Number, default: 0 },
  events: [
    {
      ts: Date,
      referrer: String,
      ua: String,
      ip: String
    }
  ]
});
```

> Tip: For production, keep analytics in a separate collection to avoid document growth issues.

---

## 🔁 Short ID generation

Use `nanoid` or a Base62 custom generator. Example (nanoid):

```js
const { customAlphabet } = require('shortid');
const alphabet = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
const nanoid = customAlphabet(alphabet, process.env.DEFAULT_SHORT_LENGTH || 7);
const shortId = nanoid();
```

Make sure `shortId` is unique by having a unique DB index and retrying on collisions.

---

## 🖼️ Screenshots

API TESTING
![WhatsApp Image 2025-12-11 at 10 55 33 PM](https://github.com/user-attachments/assets/c47b02ed-5881-4e34-8cbb-e1ce61c855a2)


![WhatsApp Image 2025-12-11 at 10 57 46 PM](https://github.com/user-attachments/assets/b9c11646-e6ba-4574-8c6d-d532895fae68)


---



## 🛠️ Future (v2)

Planned features for **version 2**:

* Full **React** frontend (create/manage links, analytics dashboard)
* Authentication (user accounts) and link ownership
* Rate-limiting and abuse protection
* Link QR codes and copy-to-clipboard
* Short link custom domains



---

## 🤝 Contributing

1. Fork the repo
2. Create feature branch `feat/awesome`
3. Commit and open PR



---

## 📫 Contact

## 👤 Author

**Author:** Raj Amarjeet Chauhan  
**Email:** rajchauhan6279@gmail.com

---
