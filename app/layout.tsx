import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { MotionPreferences } from "@/components/site";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
	subsets: ["latin"],
	variable: "--font-jakarta",
	display: "swap",
});
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
const siteName = "MoniDey";

export const metadata: Metadata = {
	metadataBase: siteUrl ? new URL(siteUrl) : undefined,
	title: {
		default: "MoniDey — Smart Budgeting for Your Everyday Life",
		template: "%s | MoniDey",
	},
	description:
		"Understand your spending, manage your budgets and make meaningful progress toward your financial goals with MoniDey.",
	applicationName: siteName,
	icons: { icon: "/icon.svg", shortcut: "/icon.svg" },
	alternates: siteUrl ? { canonical: siteUrl } : undefined,
	openGraph: {
		type: "website",
		siteName,
		title: "MoniDey — Smart Budgeting for Your Everyday Life",
		description:
			"Understand your spending, manage your budgets and make meaningful progress toward your financial goals with MoniDey.",
	},
	robots:
		process.env.NEXT_PUBLIC_INDEXING_ENABLED === "true"
			? { index: true, follow: true }
			: { index: false, follow: false },
};

export const viewport: Viewport = {
	colorScheme: "light",
	themeColor: "#fafbf8",
	width: "device-width",
	initialScale: 1,
};

export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="en">
			<body className={`${jakarta.variable} antialiased`}>
				<MotionPreferences>
					{children}
					<SpeedInsights />
				</MotionPreferences>
				{process.env.NODE_ENV === "production" && <Analytics />}
			</body>
		</html>
	);
}
