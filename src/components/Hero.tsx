import { Container, Title, Text, Group, Button, Stack, Avatar, Badge } from '@mantine/core';
import { IconMail, IconBrandLinkedin, IconBrandGithub, IconMapPin, IconBrandWhatsapp, IconBrandUpwork } from '@tabler/icons-react';
import cvData from '@/data/cv.json';
import { CVData } from '@/types';

const data: CVData = cvData;

export function Hero() {
    const { name, title, highlights, location, summary, contacts } = data.personalInfo;
    const avatarSrc = `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/avatar.jpg`;

    return (
        <Container size="lg" py="xl">
            <Group align="flex-start" gap="xl" wrap="wrap">
                <Avatar size={190} radius="md" src={avatarSrc} color="blue" variant="filled">
                    {name.split(' ').map((n) => n[0]).join('')}
                </Avatar>

                <Stack flex={1} miw={280} gap="md">
                    <div>
                        <Title order={1}>{name}</Title>
                        <Text size="xl" fw={500} c="blue" mt={4}>{title}</Text>
                    </div>

                    <Group gap="xs">
                        {highlights.map((item) => (
                            <Badge key={item} size="md" variant="light" color="blue">
                                {item}
                            </Badge>
                        ))}
                    </Group>

                    <Group gap="xs" c="dimmed">
                        <IconMapPin size={16} />
                        <Text size="sm">{location}</Text>
                    </Group>

                    <Text lh={1.65}>{summary}</Text>

                    <Group gap="sm">
                        {contacts.map((contact) => (
                            <Button
                                key={contact.type}
                                component="a"
                                href={contact.url}
                                target="_blank"
                                rel="noopener noreferrer"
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
