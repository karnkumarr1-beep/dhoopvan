# 🪔 DHOOPVAN — Premium Spiritual Fragrance Brand

**"Purity of Nature, Fragrance of Devotion"**

A full-stack luxury ecommerce website for premium Sambrani Dhoop Cups, built with Next.js 14, Firebase, Framer Motion, and Three.js.

---

## 🚀 Quick Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Firebase Setup
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project called "dhoopvan"
3. Enable **Authentication** → Email/Password + Google
4. Enable **Firestore Database** → Start in production mode
5. Copy your config to `.env.local`:

```bash
cp .env.local.example .env.local
```

Fill in your Firebase credentials in `.env.local`.

### 3. Firestore Security Rules
In Firebase Console → Firestore → Rules:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /orders/{orderId} {
      allow create: if true;
      allow read: if request.auth != null;
    }
    match /contact_submissions/{docId} {
      allow create: if true;
    }
  }
}
```

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### 5. Build for Production
```bash
npm run build
```

---

## 🌐 Deploy to Netlify

### Option A: Drag & Drop
1. Run `npm run build`
2. Drag the `.next` folder to [netlify.com/drop](https://netlify.com/drop)

### Option B: Git Deploy (Recommended)
1. Push code to GitHub
2. Connect repo to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `.next`
5. Add environment variables (Firebase config) in Netlify dashboard
6. Install **@netlify/plugin-nextjs** plugin

---

## 📁 Project Structure

```
dhoopvan/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── page.tsx            # Homepage
│   │   ├── products/           # All products listing
│   │   ├── product/[id]/       # Product detail page
│   │   ├── about/              # Brand story
│   │   ├── contact/            # Contact form
│   │   ├── auth/               # Login / Signup
│   │   └── cart/               # Cart & Checkout
│   ├── components/
│   │   ├── 3d/                 # Three.js 3D components
│   │   │   └── SambraniCup.tsx # 3D rotating dhoop cup
│   │   ├── layout/             # Navbar, Footer, CartDrawer
│   │   ├── sections/           # Page sections
│   │   └── ui/                 # Reusable UI components
│   ├── lib/
│   │   ├── firebase.ts         # Firebase config
│   │   └── products.ts         # Product data
│   ├── store/
│   │   ├── cartStore.ts        # Zustand cart state
│   │   └── authStore.ts        # Zustand auth state
│   └── styles/
│       └── globals.css         # Global styles + animations
├── netlify.toml                # Netlify deployment config
├── tailwind.config.js          # Tailwind + custom colors
├── next.config.js              # Next.js config
└── .env.local.example          # Environment variables template
```

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| `obsidian` | `#0D1B14` — Primary dark bg |
| `forest` | `#1C3A2D` — Dark green |
| `gold` | `#C9A84C` — Primary accent |
| `cream` | `#F5EDD6` — Text / light |
| `amber` | `#8B5E3C` — Warm brown |

**Fonts:**
- Display: Cormorant Garamond (luxury serif)
- Body: Jost (clean sans-serif)
- Accent: Playfair Display (italic headers)

---

## 🔥 Features

- ✅ Premium 3D animated hero (Three.js Sambrani Cup)
- ✅ 5 product pages (Rose, Mogra, Guggal, Loban, Sandal)
- ✅ Firebase Auth (Email + Google)
- ✅ Firebase Firestore (Users, Orders, Contact)
- ✅ Persistent cart (Zustand + localStorage)
- ✅ Full checkout flow with address + payment selection
- ✅ Contact form with Firebase storage
- ✅ Custom cursor, particle effects, smoke animations
- ✅ Glassmorphism design system
- ✅ Mobile responsive
- ✅ Netlify deployment ready

---

## 📦 Products

| Product | Price | Emoji |
|---------|-------|-------|
| Rose Sambrani | Rs. 149 | 🌹 |
| Mogra Sambrani | Rs. 149 | 🌸 |
| Guggal Sambrani | Rs. 169 | 🔥 |
| Loban Sambrani | Rs. 159 | ✨ |
| Sandal Sambrani | Rs. 199 | 🌿 |

---

## 🙏 Made with love for DHOOPVAN
