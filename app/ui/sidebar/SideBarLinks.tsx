import {
    UserGroupIcon,
    HomeIcon,
    DocumentDuplicateIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';

/**
 * Update - Ash - Links to display in the side navigation.
 */
const links = [
    { name: 'Home', href: '/dashboard', icon: HomeIcon },
    {
        name: 'New funding request',
        href: '/dashboard/new_request',
        icon: DocumentDuplicateIcon,
    },
];

export default function NavLinks() {
    return (
        <>
            {links.map((link) => {
                const LinkIcon = link.icon;
                return (
                    <Link
                        key={link.name}
                        href={link.href}
                        className="flex h-[48px] grow items-center justify-center gap-6 rounded-md bg-[color:var(--surface-color)] p-3 text-sm font-medium hover:bg-[color:var(--primary-color)] hover:text-[color:var(--on-primary-color)] md:flex-none md:justify-start md:p-2 md:px-3 my-6"
                    >
                        <LinkIcon className="w-6 h-6 max-w-[24px] max-h-[24px] flex-shrink-0 text-[color:var(--foreground-rgb)]" />
                        <p className="hidden md:block text-[color:var(--foreground-rgb)]">
                            {link.name}
                        </p>
                    </Link>
                );
            })}
        </>
    );
}
