'use client';

import { ActionIcon, useMantineColorScheme, useComputedColorScheme, Group } from '@mantine/core';
import { IconSun, IconMoon } from '@tabler/icons-react';

export function ThemeToggle() {
    const { setColorScheme } = useMantineColorScheme();
    const computedColorScheme = useComputedColorScheme('light', { getInitialValueInEffect: true });

    return (
        <Group justify="center">
            <ActionIcon
                onClick={() => setColorScheme(computedColorScheme === 'light' ? 'dark' : 'light')}
                variant="default"
                size="lg"
                aria-label="Toggle color scheme"
            >
                <IconSun className={computedColorScheme === 'dark' ? 'mantine-rotate-0' : 'mantine-rotate-90'} style={{ display: computedColorScheme === 'dark' ? 'none' : 'block' }} stroke={1.5} />
                <IconMoon className={computedColorScheme === 'light' ? 'mantine-rotate-0' : 'mantine-rotate-90'} style={{ display: computedColorScheme === 'light' ? 'none' : 'block' }} stroke={1.5} />
            </ActionIcon>
        </Group>
    );
}
