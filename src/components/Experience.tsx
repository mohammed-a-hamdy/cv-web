'use client';

import { Container, Title, Timeline, Text, Card, Group, Badge } from '@mantine/core';
import { IconBriefcase, IconSchool } from '@tabler/icons-react';
import cvData from '@/data/cv.json';
import { CVData } from '@/types';

const data: CVData = cvData;

export function Experience() {
    const { experience, education } = data;

    return (
        <Container size="lg" py="xl">
            <Title order={2} mb="xl">Experience & Education</Title>

            <Timeline active={1} bulletSize={32} lineWidth={2}>
                {experience.map((role, index) => (
                    <Timeline.Item key={`${role.company}-${index}`} bullet={<IconBriefcase size={16} />} title={role.role}>
                        <Card withBorder shadow="sm" radius="md" padding="md" mt="xs">
                            <Group justify="space-between" align="baseline" mb={4} wrap="wrap" gap="xs">
                                <Text fw={600} size="sm">{role.company} • {role.location}</Text>
                                <Badge size="sm" variant="light" color={index < 2 ? 'blue' : 'gray'} style={{ textTransform: 'none' }}>
                                    {role.duration}
                                </Badge>
                            </Group>

                            <Text size="sm" mb="sm" lh={1.55}>{role.description}</Text>

                            {role.achievements && role.achievements.length > 0 && (
                                <ul style={{ paddingLeft: 20, margin: 0, marginBottom: role.tech ? 12 : 0 }}>
                                    {role.achievements.map((item, i) => (
                                        <li key={i} style={{ marginBottom: 4 }}>
                                            <Text size="sm" lh={1.5}>{item}</Text>
                                        </li>
                                    ))}
                                </ul>
                            )}

                            {role.tech && role.tech.length > 0 && (
                                <Group gap={6} mt="xs">
                                    {role.tech.map((item) => (
                                        <Badge key={item} size="xs" variant="outline" color="blue" style={{ textTransform: 'none' }}>
                                            {item}
                                        </Badge>
                                    ))}
                                </Group>
                            )}
                        </Card>
                    </Timeline.Item>
                ))}

                <Timeline.Item bullet={<IconSchool size={16} />} title="Education" lineVariant="dashed">
                    {education.map((edu, index) => (
                        <Card key={index} withBorder shadow="sm" radius="md" padding="md" mt="xs">
                            <Text fw={600}>{edu.institution}</Text>
                            <Text size="sm">{edu.degree}</Text>
                            <Text size="xs" c="dimmed" mt={4}>{edu.year}</Text>
                        </Card>
                    ))}
                </Timeline.Item>
            </Timeline>
        </Container>
    );
}
