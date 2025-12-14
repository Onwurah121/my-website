# Developer Portfolio

A modern, responsive, and visually impressive developer portfolio built with Next.js 14+, TypeScript, TailwindCSS, and Shadcn/UI.

## Features

- ⚡ **Modern Tech Stack**: Next.js 14+ (App Router), TypeScript, TailwindCSS
- 🎨 **Beautiful UI**: Built with Shadcn/UI and Framer Motion animations
- 📱 **Fully Responsive**: Mobile-first design for all devices
- 🌙 **Dark Mode**: Integrated with `next-themes`
- 📧 **Contact Form**: Functional form with email integration (Resend)
- 🔎 **SEO Optimized**: Metadata and sitemap configuration
- 🧩 **Modular Components**: Clean architecture for easy customization

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/portfolio.git
   cd portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env.local` file in the root directory and add your Resend API Key:
   ```env
   RESEND_API_KEY=re_123456789
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Customization

- **Personal Info**: Update `src/components/sections/Hero.tsx`, `About.tsx`, etc.
- **Projects**: Modify the `projects` array in `src/components/sections/Projects.tsx`.
- **Skills**: Update the `skills` object in `src/components/sections/Skills.tsx`.
- **Colors**: Adjust `src/app/globals.css` CSS variables to change the theme.

## Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new).

1. Push your code to a GitHub repository.
2. Import the project in Vercel.
3. Add your environment variables (RESEND_API_KEY).
4. Deploy!

## License

MIT
