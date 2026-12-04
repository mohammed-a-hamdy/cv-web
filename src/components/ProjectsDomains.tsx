import { Container, Title, SimpleGrid, Card, Text, Badge, Group, Stack } from '@mantine/core';
import cvData from '@/data/cv.json';
import { CVData } from '@/types';

const data: CVData = cvData;

export function ProjectsDomains() {
    const { featuredProjects, skills } = data;

    return (
        <Container size="lg" py="xl">
            <Stack gap="xl">
                <div>
                    <Title order={2} mb="lg">Featured Systems & Products</Title>
                    <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
                        {featuredProjects.map((project) => (
                            <Card key={project.name} shadow="sm" padding="lg" radius="md" withBorder>
                                <Stack justify="space-between" h="100%" gap="md">
                                    <div>
                                        <Badge color="blue" variant="light" size="sm" mb="xs" style={{ textTransform: 'none' }}>
                                            {project.category}
                                        </Badge>
                                        <Text fw={600} size="md" lh={1.3}>{project.name}</Text>
                                        <Text size="xs" c="dimmed" mt={2} mb="sm">{project.organization}</Text>
                                        <Text size="sm" lh={1.55}>
                                            {project.description}
                                        </Text>
                                    </div>

                                    <Group gap={6}>
                                        {project.tags.map((tag) => (
                                            <Badge key={tag} size="xs" variant="outline" style={{ textTransform: 'none' }}>
                                                {tag}
                                            </Badge>
                                        ))}
                                    </Group>
                                </Stack>
                            </Card>
                        ))}
                    </SimpleGrid>
                </div>

                <Card withBorder shadow="sm" radius="md" padding="lg">
                    <Text fw={600} size="lg" mb="md">Industry Domains</Text>
                    <Group gap="xs">
                        {skills.domains.map((domain) => (
                            <Badge key={domain} size="md" variant="light" color="grape" style={{ textTransform: 'none' }}>
                                {domain}
                            </Badge>
                        ))}
                    </Group>
                </Card>
            </Stack>
        </Container>
    );
}
