import { Container, Title, SimpleGrid, Card, Text, Badge, Group } from '@mantine/core';
import cvData from '@/data/cv.json';
import { CVData } from '@/types';

const data = cvData as unknown as CVData;

export function ProjectsDomains() {
    const { projectDomains } = data;

    return (
        <Container size="lg" py="xl">
            <Title order={2} mb="lg">Project Domains</Title>
            <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
                {projectDomains.map((domain) => (
                    <Card key={domain.name} shadow="sm" padding="lg" radius="md" withBorder>
                        <Group justify="space-between" mb="xs">
                            <Text fw={500}>{domain.name}</Text>
                            <Badge color="pink" variant="light">Domain</Badge>
                        </Group>

                        <Text size="sm" c="dimmed" mb="md">{domain.company}</Text>

                        <Text size="sm" mb="md">
                            {domain.description}
                        </Text>

                        <Group gap="xs">
                            {domain.tags.map(tag => (
                                <Badge key={tag} size="xs" variant="outline">{tag}</Badge>
                            ))}
                        </Group>
                    </Card>
                ))}
            </SimpleGrid>
        </Container>
    );
}
