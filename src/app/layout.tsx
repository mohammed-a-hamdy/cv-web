import type { Metadata } from 'next';
import '@mantine/core/styles.css';
import { ColorSchemeScript, MantineProvider, createTheme } from '@mantine/core';
import './globals.css';

export const metadata: Metadata = {
    title: 'Mohammed A. Hamdy — Lead Full-Stack Web & Mobile Engineer | AI Systems',
    description:
        'Lead Full-Stack Web & Mobile Engineer with 8+ years of experience building scalable web apps, cross-platform & native mobile apps, distributed data pipelines, and AI/LLM/MCP systems.',
};

const theme = createTheme({
    primaryColor: 'blue',
    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif',
});

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <ColorSchemeScript />
            </head>
            <body>
                <MantineProvider theme={theme}>{children}</MantineProvider>
            </body>
        </html>
    );
}
