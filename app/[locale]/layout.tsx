import type { Metadata } from "next";
import { Cinzel, Inter } from "next/font/google";
import "../globals.css";
import ConfigureAmplifyClientSide from "@/components/ConfigureAmplifyClientSide";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/app/i18n/routing';

const cinzel = Cinzel({
  variable: "--font-serif",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PhiloGame - Debate with AI Philosophers",
  description: "A fast, scalable chat game powered by AWS Bedrock",
};

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Ensure that the incoming `locale` is valid
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body
        className={`${cinzel.variable} ${inter.variable} antialiased bg-marble-white text-obsidian font-sans`}
      >
        <ConfigureAmplifyClientSide />
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
