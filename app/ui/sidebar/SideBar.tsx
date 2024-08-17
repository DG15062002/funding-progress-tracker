/**
 * Update - Ash:
 *     Main component for Side bar
 */

'use client';

import Link from 'next/link';
import NavLinks from './SideBarLinks';
import { PowerIcon } from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export function SideBar() {
    const router = useRouter();
    const [message, setMessage] = useState('');

    const handleLogout = async (e: React.FormEvent) => {
        e.preventDefault();

        const res = await fetch('/api/auth/logout', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (res.status === 200) {
            setMessage('Logout successful!');
            router.push('/login');
        } else {
            const data = await res.json();
            setMessage(`Error: ${data.error}`);
        }
    };

    return (
        <div className="flex h-full flex-col px-3 py-4 md:px-2 bg-[color:var(--background-end-rgb)] text-[color:var(--foreground-rgb)]">
            <div className="flex grow flex-row justify-between space-x-2 md:flex-col md:space-x-0 md:space-y-2">
                <NavLinks />
                <div className="hidden h-auto w-full grow rounded-md bg-[color:var(--surface-color)] md:block"></div>
                <form onSubmit={handleLogout}>
                    <button className="flex h-[48px] w-full grow items-center justify-center gap-2 rounded-md bg-[color:var(--surface-color)] p-3 text-sm font-medium hover:bg-[color:var(--primary-color)] hover:text-[color:var(--on-primary-color)] md:flex-none md:justify-start md:p-2 md:px-3">
                        <PowerIcon className="w-6" />
                        <div className="hidden md:block">Sign Out</div>
                    </button>
                </form>
                {message && (
                    <p className="text-sm text-red-500 mt-2">{message}</p>
                )}
            </div>
        </div>
    );
}
