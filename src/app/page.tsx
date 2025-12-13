import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Skills } from '@/components/Skills';
import { ProjectsDomains } from '@/components/ProjectsDomains';
import { Experience } from '@/components/Experience';
import { Certifications } from '@/components/Certifications';
import { Box, Divider } from '@mantine/core';

export default function Home() {
    return (
        <main>
            <Header />
            <Box component="section" bg="var(--mantine-color-body)">
                <Hero />
            </Box>
            <Divider />
            <Box component="section" bg="light-dark(var(--mantine-color-gray-0), var(--mantine-color-dark-6))">
                <Skills />
            </Box>
            <Divider />
            <Box component="section">
                <Certifications />
            </Box>
            <Divider />
            <Box component="section" bg="light-dark(var(--mantine-color-gray-0), var(--mantine-color-dark-6))">
                <ProjectsDomains />
            </Box>
            <Divider />
            <Box component="section">
                <Experience />
            </Box>
        </main>
    );
}
