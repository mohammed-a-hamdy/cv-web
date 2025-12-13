import { Container, Title, Badge, Group, Card, SimpleGrid, Text } from '@mantine/core';
import cvData from '@/data/cv.json';
import { CVData } from '@/types';

const data = cvData as unknown as CVData;

export function Skills() {
    const { skills } = data;

    return (
        <Container size="lg" py="xl">
            <Title order={2} mb="lg">Skills</Title>

            <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
                <Card withBorder shadow="sm" radius="md">
                    <Text fw={500} size="lg" mb="md">Top Skills</Text>
                    <Group gap="xs">
                        {skills.top.map(skill => (
                            <Badge key={skill} size="lg" variant="gradient" gradient={{ from: 'blue', to: 'cyan' }}>{skill}</Badge>
                        ))}
                    </Group>
                </Card>

                <Card withBorder shadow="sm" radius="md">
                    <Text fw={500} size="lg" mb="md">Tech Stack</Text>
                    <Group gap="xs">
                        {[...skills.languages, ...skills.frameworks].map(skill => (
                            <Badge key={skill} size="lg" variant="gradient">{skill}</Badge>
                        ))}
                    </Group>
                </Card>

                <Card withBorder shadow="sm" radius="md" style={{ gridColumn: '1 / -1' }}>
                    <Text fw={500} size="lg" mb="md">Testing Tools & Frameworks</Text>
                    <Group gap="xs">
                        {skills.testing.map(skill => (
                            <Badge key={skill} variant="outline" color="gray">{skill}</Badge>
                        ))}
                        {skills.tools.map(skill => (
                            <Badge key={skill} variant="outline" color="gray">{skill}</Badge>
                        ))}
                    </Group>
                </Card>
            </SimpleGrid>
        </Container>
    );
}
