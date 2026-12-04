import { Container, Group, Text, Box, Anchor, ThemeIcon } from '@mantine/core';
import { IconTerminal2 } from '@tabler/icons-react';
import { ThemeToggle } from './ThemeToggle';

export function Header() {
    return (
        <Box
            component="header"
            py="md"
            style={{
                borderBottom: '1px solid var(--mantine-color-default-border)',
                position: 'sticky',
                top: 0,
                zIndex: 100,
                backgroundColor: 'var(--mantine-color-body)',
            }}
        >
            <Container size="lg">
                <Group justify="space-between">
                    <Group gap="sm">
                        <ThemeIcon size="md" radius="md" variant="gradient" gradient={{ from: 'blue', to: 'cyan' }}>
                            <IconTerminal2 size={18} />
                        </ThemeIcon>
                        <Text fw={700} size="lg">Mohammed A. Hamdy</Text>
                    </Group>

                    <Group gap="lg">
                        <Group gap="md" visibleFrom="sm">
                            <Anchor href="#skills" size="sm" c="dimmed" underline="hover">Skills</Anchor>
                            <Anchor href="#projects" size="sm" c="dimmed" underline="hover">Projects</Anchor>
                            <Anchor href="#experience" size="sm" c="dimmed" underline="hover">Experience</Anchor>
                            <Anchor href="#certifications" size="sm" c="dimmed" underline="hover">Certifications</Anchor>
                        </Group>
                        <ThemeToggle />
                    </Group>
                </Group>
            </Container>
        </Box>
    );
}
