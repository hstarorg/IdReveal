import { type IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { faDiscord, faGoogle, faTelegram, faXTwitter } from '@fortawesome/free-brands-svg-icons';
import { type PlatformName } from '@/app/hooks/useOAuthInfo';

export type PlatformConfig = {
  name: PlatformName;
  label: string;
  icon: IconDefinition;
  desc: string;
  protocol: string;
  scopes: string[];
  idLabel: string;
  usernameLabel: string;
  iconContainerClass: string;
};

export const Platforms: PlatformConfig[] = [
  {
    name: 'google',
    label: 'Google',
    icon: faGoogle,
    desc: 'Inspect your Google numeric sub ID, verified email, and OAuth profile payload.',
    protocol: 'OAuth 2.0',
    scopes: ['openid', 'email'],
    idLabel: 'Google ID',
    usernameLabel: 'Email',
    iconContainerClass:
      'bg-blue-500/10 text-blue-600 ring-1 ring-blue-500/20 dark:bg-blue-400/10 dark:text-blue-400 dark:ring-blue-400/20',
  },
  {
    name: 'x',
    label: 'X',
    icon: faXTwitter,
    desc: 'Retrieve your X (Twitter) user ID, handle, metrics, and account metadata via API v2.',
    protocol: 'OAuth 2.0 PKCE',
    scopes: ['users.read', 'tweet.read'],
    idLabel: 'X User ID',
    usernameLabel: 'Handle',
    iconContainerClass:
      'bg-foreground/8 text-foreground ring-1 ring-foreground/15 dark:bg-foreground/12 dark:text-foreground dark:ring-foreground/20',
  },
  {
    name: 'telegram',
    label: 'Telegram',
    icon: faTelegram,
    desc: 'Connect via Telegram Login Widget to reveal your numeric Telegram ID and username.',
    protocol: 'Login Widget',
    scopes: ['profile'],
    idLabel: 'Telegram ID',
    usernameLabel: 'Username',
    iconContainerClass:
      'bg-sky-500/10 text-sky-600 ring-1 ring-sky-500/20 dark:bg-sky-400/10 dark:text-sky-400 dark:ring-sky-400/20',
  },
  {
    name: 'discord',
    label: 'Discord',
    icon: faDiscord,
    desc: 'Authorize with Discord to inspect your Snowflake user ID, username, and account details.',
    protocol: 'OAuth 2.0',
    scopes: ['identify', 'email'],
    idLabel: 'Discord ID',
    usernameLabel: 'Username',
    iconContainerClass:
      'bg-indigo-500/10 text-indigo-600 ring-1 ring-indigo-500/20 dark:bg-indigo-400/10 dark:text-indigo-400 dark:ring-indigo-400/20',
  },
];
