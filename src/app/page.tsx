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
            <Box component="section" id="about" bg="var(--mantine-color-body)">
                <Hero />
            </Box>
            <Divider />
            <Box component="section" id="skills" bg="light-dark(var(--mantine-color-gray-0), var(--mantine-color-dark-6))">
                <Skills />
            </Box>
            <Divider />
            <Box component="section" id="projects">
                <ProjectsDomains />
            </Box>
            <Divider />
            <Box component="section" id="experience" bg="light-dark(var(--mantine-color-gray-0), var(--mantine-color-dark-6))">
                <Experience />
            </Box>
            <Divider />
            <Box component="section" id="certifications">
                <Certifications />
            </Box>
        </main>
    );
}
