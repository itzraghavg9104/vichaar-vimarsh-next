# विचार विमर्श - Vichaar Vimarsh

A beautiful bilingual platform for sharing thoughts, poems, and stories in Hindi and English.

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4)
![Firebase](https://img.shields.io/badge/Firebase-12-FFCA28)

## Features

- 📝 **Bilingual Support** - Full support for Hindi and English content
- 🔐 **Firebase Authentication** - Secure user authentication with Google
- 🗄️ **Firebase Firestore** - Real-time database for posts and comments
- 🖼️ **Cloudinary Integration** - Media upload and optimization
- 📱 **Mobile-First Design** - Bottom navigation bar for mobile devices
- 🌓 **Dark/Light Mode** - Theme toggle with system preference detection
- 🔍 **Search & Filter** - Find content by category and language
- 📊 **SEO Optimized** - Sitemap, robots.txt, and meta tags

## Categories

- **कविताएं (Poems)** - Beautiful verses that touch the heart
- **कहानियां (Stories)** - Engaging narratives and tales
- **विचार (Thoughts)** - Deep reflections and musings
- **गैलरी (Gallery)** - Visual art and photography

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Firebase project
- Cloudinary account

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/vichaar-vimarsh.git
cd vichaar-vimarsh
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` from the example:
```bash
cp env.example .env.local
```

4. Update `.env.local` with your credentials:
```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Cloudinary Configuration
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=your_upload_preset

# Admin Email
NEXT_PUBLIC_ADMIN_EMAIL=your_admin_email@gmail.com
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── [category]/         # Dynamic category pages
│   ├── posts/[id]/         # Individual post pages
│   ├── about/              # About page
│   ├── contact/            # Contact page
│   ├── search/             # Search page
│   └── admin/              # Admin pages (protected)
├── components/
│   ├── layout/             # Navbar, Footer, MobileBottomNav
│   ├── posts/              # PostCard, PostGrid
│   └── providers/          # ThemeProvider, AuthProvider
├── lib/
│   ├── firebase/           # Firebase config and Firestore
│   └── cloudinary.ts       # Cloudinary utilities
└── types/                  # TypeScript definitions
```

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Authentication:** Firebase Auth
- **Database:** Firebase Firestore
- **Media:** Cloudinary
- **Icons:** Lucide React

## Deployment

Deploy to Vercel for the best experience:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.

---

Made with ❤️ in India
