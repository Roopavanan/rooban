import type { Metadata, Viewport } from "next";
import {
	JetBrains_Mono as FontMono,
	Orbitron as FontDisplay,
	Poppins as FontSans,
} from "next/font/google";
import "@/app/styles/globals.css";

const fontSans = FontSans({
	subsets: ["latin"],
	weight: ["300", "400", "500", "600", "700", "800"],
	variable: "--font-sans",
	display: "swap",
});

/* Display face for HUD chrome, district names and headings. */
const fontDisplay = FontDisplay({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700", "800", "900"],
	variable: "--font-display",
	display: "swap",
});

/* Mono face for the terminal, stat readouts and tags. */
const fontMono = FontMono({
	subsets: ["latin"],
	weight: ["400", "500", "700"],
	variable: "--font-mono",
	display: "swap",
});

export const viewport: Viewport = {
	themeColor: "#04050d",
	colorScheme: "dark",
	width: "device-width",
	initialScale: 1,
	viewportFit: "cover",
};
export const metadata: Metadata = {
  title: "Rooban | Freelance Website Developer & Digital Marketing Expert in Pondicherry",
  description:
    "Best budget-friendly website development, digital marketing, social media marketing, and Meta Ads services in Pondicherry. Helping startups and businesses grow online with high-converting websites and performance marketing strategies.",
  keywords: [
    "Best website developer Pondicherry",
    "Digital marketing freelancer Pondicherry",
    "Social media marketing Pondicherry",
    "Meta Ads expert Pondicherry",
    "Budget friendly website development",
    "Business growth marketing India",
    "Freelance web developer Pondicherry",
    "Performance marketing freelancer",
    "Frontend Developer Pondicherry",
    "Affordable digital marketing services",
  ],
  authors: [
    { name: "Roopavanan R", url: "https://rooban.info/" },
  ],
  creator: "Roopavanan R",
  robots: "index, follow",
  openGraph: {
    title:
      "Rooban | Freelance Website Developer & Digital Marketer   | Pondicherry",
    description:
      "Grow your business with modern website development, social media marketing, and Meta Ads strategy. Affordable freelance services for brands and startups in Pondicherry.",
    url: "https://rooban.info/",
    siteName: "Rooban Portfolio",
    images: [
      {
        url: "https://rooban.info/logo.png",
        width: 1200,
        height: 630,
        alt: "Freelance Website Developer & Digital Marketing Expert - Rooban",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Freelance Digital Marketing & Website Developer | Pondicherry",
    description:
      "Affordable websites, social media marketing, and Meta Ads campaigns designed to help businesses scale and grow online.",
    images: ["https://rooban.info/logo.png"],
    creator: "@yourTwitterHandle",
  },
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			className={`${fontSans.variable} ${fontDisplay.variable} ${fontMono.variable}`}
		>
			<body className="bg-void-900 font-sans text-[#dbe6f2] antialiased">
				{children}
			</body>
		</html>
	);
}
