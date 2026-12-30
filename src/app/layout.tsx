import type { Metadata } from "next";
import { Source_Sans_3, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import ClientLayout from "./components/ClientLayout";

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  axes: ["opsz"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.alex-labuda.com"),
  title: "Alex Labuda | Data Scientist, Marketing Science",
  description: "Data Scientist, Marketing Science, at Butler/Till. Bayesian marketing mix modeling, incrementality testing and causal inference for healthcare marketing.",
  keywords: "Data Scientist, Marketing Science, Marketing Mix Modeling, Incrementality Testing, Causal Inference, Machine Learning, MLOps, Python, R, Tableau, Google Cloud Platform, Vertex AI, Predictive Modeling, Time Series Forecasting",
  authors: [{ name: "Alex Labuda" }],
  openGraph: {
    title: "Alex Labuda | Data Scientist, Marketing Science",
    description: "Data Scientist, Marketing Science, at Butler/Till. Bayesian marketing mix modeling, incrementality testing and causal inference for healthcare marketing.",
    url: "https://www.alex-labuda.com",
    siteName: "Alex Labuda Portfolio",
    images: [
      {
        url: "https://www.alex-labuda.com/images/headshot-portfolio.jpeg",
        width: 1200,
        height: 630,
        alt: "Alex Labuda",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alex Labuda | Data Scientist, Marketing Science",
    description: "Data Scientist, Marketing Science, at Butler/Till. Bayesian marketing mix modeling, incrementality testing and causal inference for healthcare marketing.",
    images: ["https://www.alex-labuda.com/images/headshot-portfolio.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    // Relative, so each page resolves to its own URL rather than the homepage
    canonical: "./",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sourceSans.variable} ${sourceSerif.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Alex Labuda",
              "jobTitle": "Data Scientist, Marketing Science",
              "url": "https://www.alex-labuda.com",
              "image": "https://www.alex-labuda.com/images/headshot-portfolio.jpeg",
              "sameAs": [
                "https://github.com/alexlabuda",
                "https://www.linkedin.com/in/alex-labuda"
              ],
              "knowsAbout": [
                "Marketing Mix Modeling",
                "Causal Inference",
                "Machine Learning",
                "Python",
                "R",
                "Data Visualization",
                "Predictive Modeling",
                "MLOps",
                "Tableau",
                "Google Cloud Platform",
                "Vertex AI"
              ],
              "knowsLanguage": ["English"],
              "alumniOf": {
                "@type": "CollegeOrUniversity",
                "name": "SUNY New Paltz"
              },
              "skills": [
                "Machine Learning",
                "Deep Learning",
                "Time Series Forecasting",
                "Media Mix Modeling",
                "Python Development",
                "R Programming",
                "SQL",
                "Data Visualization",
                "MLOps",
                "Cloud Architecture",
                "Google Cloud Platform",
                "Data Science Leadership"
              ],
              "worksFor": {
                "@type": "Organization",
                "name": "Butler/Till"
              }
            })
          }}
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col">
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}
