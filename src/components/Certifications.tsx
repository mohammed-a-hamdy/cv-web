import { Container, Title, Card, Text, Group, Badge, SimpleGrid, ThemeIcon } from '@mantine/core';
import { IconCertificate } from '@tabler/icons-react';
import cvData from '@/data/cv.json';
import { CVData } from '@/types';

const data: CVData = cvData;

export function Certifications() {
    const { certifications } = data;

    return (
        <Container size="lg" py="xl">
            <Title order={2} mb="lg">Certifications</Title>

            <SimpleGrid cols={{ base: 1, md: 2 }} spacing="lg">
                {certifications.map((cert) => (
                    <Card key={cert.name} withBorder shadow="sm" radius="md" padding="lg">
                        <Group align="flex-start" wrap="nowrap">
                            <ThemeIcon size="xl" radius="md" variant="light" color="green">
                                <IconCertificate size={24} />
                            </ThemeIcon>

                            <div style={{ flex: 1 }}>
                                <Text fw={600} size="lg" lh={1.25} mb={4}>{cert.name}</Text>
                                <Text size="sm" c="dimmed" mb={2}>{cert.issuer}</Text>
                                <Text size="xs" c="dimmed" mb="sm">Issued {cert.date}</Text>

                                {cert.credentialId && (
                                    <Text size="xs" mb="sm" style={{ fontFamily: 'monospace' }}>
                                        ID: {cert.credentialId}
                                    </Text>
                                )}

                                {cert.skills && (
                                    <Group gap={6} mt="xs">
                                        {cert.skills.map((skill) => (
                                            <Badge key={skill} size="xs" variant="outline" color="gray" style={{ textTransform: 'none' }}>
                                                {skill}
                                            </Badge>
                                        ))}
                                    </Group>
                                )}
                            </div>
                        </Group>
                    </Card>
                ))}
            </SimpleGrid>
        </Container>
    );
}
