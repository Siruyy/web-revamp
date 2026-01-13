
# Marci Metzger - Real Estate Website Revamp

A modern, high-performance real estate landing page built with **Next.js 14**, **TailwindCSS**, and **Framer Motion**.  
**This project is a design and technical revamp of [marcimetzger.com](https://marcimetzger.com/).**  
Designed to reflect a premium "Navy & Gold" aesthetic with responsive layouts and smooth animations.

![Preview](public/images/rs=w1200,h600,cgtrue,m.jpg)

## 🚀 Technologies

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Styling**: [TailwindCSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Fonts**: [Google Fonts](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) (Inter & Playfair Display)

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+ installed

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/web-revamp-next.git
   cd web-revamp-next
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Project Structure

```
├── src/
│   ├── app/
│   │   ├── layout.js      # Root layout, fonts, metadata
│   │   ├── page.js        # Main landing page
│   │   └── globals.css    # Tailwind & global styles
│   └── components/        # UI Components (Hero, Gallery, etc.)
├── public/                # Static assets (images)
└── tailwind.config.js     # Design system config
```

## 🌐 Deployment (Vercel)

The easiest way to deploy this Next.js app is to use the [Vercel Platform](https://vercel.com/new).

1. Push your code to a GitHub repository.
2. Go to **Vercel Dashboard** > **Add New...** > **Project**.
3. Import your GitHub repository.
4. **Framework Preset**: Next.js (Automatic).
5. **Root Directory**: `.` (or `web-revamp-next` if in a monorepo).
6. Click **Deploy**.

For more details, check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying).

## 📄 License

This project is created for a web builder assignment. Assets and content belong to their respective owners.
