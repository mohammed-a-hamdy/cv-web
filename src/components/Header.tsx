import { Container, Group, Text, Box } from '@mantine/core';
import { ThemeToggle } from './ThemeToggle';

export function Header() {
    return (
        <Box component="header" py="md" style={{ borderBottom: '1px solid var(--mantine-color-default-border)' }}>
            <Container size="lg">
                <Group justify="space-between">
                    <Text fw={700} size="lg"># Mohammed A. Hamdy</Text>
                    <ThemeToggle />
                </Group>
            </Container>
        </Box>
    );
}
