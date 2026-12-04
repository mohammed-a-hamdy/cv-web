import { Container, Title, Badge, Group, Card, SimpleGrid, Text, ThemeIcon } from '@mantine/core';
import {
    IconSparkles,
    IconCrown,
    IconDeviceDesktopCode,
    IconDeviceMobileCode,
    IconServer,
    IconCloudComputing,
    IconCode,
    IconShieldCheck,
} from '@tabler/icons-react';
import cvData from '@/data/cv.json';
import { CVData } from '@/types';

const data: CVData = cvData;

export function Skills() {
    const { skills } = data;

    const groups = [
        {
            title: 'Core Leadership & Architecture',
            icon: IconCrown,
            color: 'blue',
            variant: 'gradient' as const,
            gradient: { from: 'blue', to: 'cyan' },
            items: skills.top,
        },
        {
            title: 'AI, LLM & Agentic Engineering',
            icon: IconSparkles,
            color: 'violet',
            variant: 'gradient' as const,
            gradient: { from: 'violet', to: 'indigo' },
            items: skills.aiAndLlm,
        },
        {
            title: 'Frontend & Full-Stack Web',
            icon: IconDeviceDesktopCode,
            color: 'cyan',
            variant: 'light' as const,
            items: skills.frontendAndWeb,
        },
        {
            title: 'Mobile & Native Development',
            icon: IconDeviceMobileCode,
            color: 'teal',
            variant: 'light' as const,
            items: skills.mobile,
        },
        {
            title: 'Backend, APIs & Databases',
            icon: IconServer,
            color: 'indigo',
            variant: 'light' as const,
            items: skills.backendAndData,
        },
        {
            title: 'Languages',
            icon: IconCode,
            color: 'blue',
            variant: 'light' as const,
            items: skills.languages,
        },
        {
            title: 'Cloud, DevOps & Observability',
            icon: IconCloudComputing,
            color: 'orange',
            variant: 'outline' as const,
            items: skills.cloudAndDevops,
        },
        {
            title: 'Testing, Quality & Reliability (SDET)',
            icon: IconShieldCheck,
            color: 'gray',
            variant: 'outline' as const,
            items: skills.testing,
        },
    ];

    return (
        <Container size="lg" py="xl">
            <Title order={2} mb="lg">Technical Skills & Leadership</Title>

            <SimpleGrid cols={{ base: 1, md: 2 }} spacing="md">
                {groups.map((group) => {
                    const Icon = group.icon;
                    return (
                        <Card key={group.title} withBorder shadow="sm" radius="md" padding="lg">
                            <Group gap="sm" mb="md">
                                <ThemeIcon size="md" radius="md" variant="light" color={group.color}>
                                    <Icon size={18} />
                                </ThemeIcon>
                                <Text fw={600} size="lg">{group.title}</Text>
                            </Group>
                            <Group gap="xs">
                                {group.items.map((skill) => (
                                    <Badge
                                        key={skill}
                                        size="md"
                                        variant={group.variant}
                                        color={group.color}
                                        gradient={group.gradient}
                                        style={{ textTransform: 'none' }}
                                    >
                                        {skill}
                                    </Badge>
                                ))}
                            </Group>
                        </Card>
                    );
                })}
            </SimpleGrid>
        </Container>
    );
}
