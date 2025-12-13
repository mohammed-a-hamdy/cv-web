import { Container, Title, Text, Group, Button, Stack, ThemeIcon, Avatar } from '@mantine/core';
import { IconMail, IconBrandLinkedin, IconBrandGithub, IconMapPin, IconBrandWhatsapp, IconBrandUpwork } from '@tabler/icons-react';
import cvData from '@/data/cv.json';
import { CVData } from '@/types';

const data = cvData as unknown as CVData;

export function Hero() {
    const { name, title, location, contacts, summary } = data.personalInfo;

    return (
        <Container size="lg" py="xl">
            <Group align="flex-start" gap="xl">
                {/* Avatar Placeholder */}
                <Avatar size={200} radius="md" src={null} color="blue" variant="filled">
                    {name.split(' ').map((n) => n[0]).join('')}
                </Avatar>

                <Stack flex={1}>
                    <div>
                        <Title order={1}>{name}</Title>
                        <Text size="xl" c="dimmed">{title}</Text>
                    </div>

                    <Group gap="xs" c="dimmed">
                        <IconMapPin size={16} />
                        <Text size="sm">{location}</Text>
                    </Group>

                    <Text>{summary}</Text>

                    <Group>
                        {contacts.map((contact) => (
                            <Button
                                key={contact.type}
                                component="a"
                                href={contact.url}
                                target="_blank"
                                variant="light"
                                leftSection={
                                    contact.type === 'email' ? <IconMail size={18} /> :
                                        contact.type === 'linkedin' ? <IconBrandLinkedin size={18} /> :
                                            contact.type === 'whatsapp' ? <IconBrandWhatsapp size={18} /> :
                                                contact.type === 'upwork' ? <IconBrandUpwork size={18} /> :
                                                    <IconBrandGithub size={18} />
                                }
                            >
                                {contact.value}
                            </Button>
                        ))}
                    </Group>
                </Stack>
            </Group>
        </Container>
    );
}
