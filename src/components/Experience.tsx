'use client';

import { Container, Title, Timeline, Text, Card } from '@mantine/core';
import { IconBriefcase, IconSchool } from '@tabler/icons-react';
import cvData from '@/data/cv.json';
import { CVData } from '@/types';

const data = cvData as unknown as CVData;

export function Experience() {
    const { experience, education } = data;

    return (
        <Container size="lg" py="xl">
            <Title order={2} mb="xl">Experience</Title>

            <Timeline active={-1} bulletSize={32} lineWidth={2}>
                {experience.map((role, index) => (
                    <Timeline.Item key={index} bullet={<IconBriefcase size={16} />} title={role.role}>
                        <Card withBorder shadow="sm" radius="md" padding="md" mt="xs">
                            <Text c="dimmed" size="sm" mb={4}>{role.company} • {role.location}</Text>
                            <Text size="xs" c="dimmed" mb="sm">{role.duration}</Text>
                            <Text size="sm" mb="sm">{role.description}</Text>
                            {role.achievements && (
                                <ul style={{ paddingLeft: 20, margin: 0 }}>
                                    {role.achievements.map((item, i) => (
                                        <li key={i}><Text size="sm">{item}</Text></li>
                                    ))}
                                </ul>
                            )}
                        </Card>
                    </Timeline.Item>
                ))}

                <Timeline.Item bullet={<IconSchool size={16} />} title="Education" lineVariant="dashed">
                    {education.map((edu, index) => (
                        <Card key={index} withBorder shadow="sm" radius="md" padding="md" mt="xs">
                            <Text fw={500}>{edu.institution}</Text>
                            <Text size="sm">{edu.degree}</Text>
                            <Text size="xs" c="dimmed">{edu.year}</Text>
                        </Card>
                    ))}
                </Timeline.Item>
            </Timeline>
        </Container>
    );
}
