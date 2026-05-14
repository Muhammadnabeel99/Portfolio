import './globals.css';

export const metadata = {
  title: 'Muhammad Nabeel — Front-End Developer',
  description: 'Final-year CS graduate building fast, clean web experiences with React & Next.js. Open to front-end and full-stack roles.',
  keywords: ['React Developer', 'Front-End Developer', 'JavaScript', 'Next.js', 'Muhammad Nabeel', 'Web Developer Pakistan'],
  openGraph: {
    title: 'Muhammad Nabeel — Front-End Developer',
    description: 'Building fast, clean web experiences with React & Next.js.',
    url: 'https://muhammadnabeel.vercel.app',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>⚡</text></svg>" />
      </head>
      <body>{children}</body>
    </html>
  );
}
