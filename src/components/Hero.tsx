import { Container, Title, Text, Group, Button, Stack, ThemeIcon, Avatar } from '@mantine/core';
import { IconMail, IconBrandLinkedin, IconBrandGithub, IconMapPin, IconBrandWhatsapp, IconBrandUpwork } from '@tabler/icons-react';
import cvData from '@/data/cv.json';
import { CVData } from '@/types';

const data = cvData as unknown as CVData;

export function Hero() {
    const { name, title, location, contacts } = data.personalInfo;

    return (
        <Container size="lg" py="xl">
            <Group align="flex-start" gap="xl">
                {/* Avatar Placeholder */}
                <Avatar size={200} radius="md" src={"avatar.jpg"} color="blue" variant="filled">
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

                    <Text>
                        QA Engineer specializing in both Manual Testing and Test Automation, with strong experience across <b>fintech</b>, <b>education</b>, <b>payroll</b>, and <b>healthcare</b> domains. I bring hands-on proficiency in <   b>functional testing</b>, <b>regression testing</b>, <b>integration testing</b>, <b>API testing</b>, <b>usability testing</b>, <b>cross-browser testing</b>, <b>performance testing</b>, and <b>end-to-end testing</b>. My technical background with <b>Node.js</b>, <b>Python</b>, <b>ReactJS</b>, <b>REST APIs</b>, and <b>SQL</b> enables me to thoroughly validate and troubleshoot complex, data-driven web applications.
                    </Text>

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
