'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import styles from './register.module.css';

export default function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [userType, setUserType] = useState('investor');
    const [message, setMessage] = useState('');
    const router = useRouter();

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            setMessage('Passwords do not match!');
            return;
        }

        const res = await fetch('/api/auth/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, email, password, userType }),
        });

        const data = await res.json();

        if (res.status === 201) {
            setMessage('Registration successful!');
            setTimeout(() => router.push('/dashboard'), 2500);
        } else {
            setMessage(`Error: ${data.error}`);
        }
    };

    return (
        <div className={styles['page-container']}>
            <div className={styles['container']}>
                <div className={styles['form-container']}>
                    <h1 className={styles['title']}>Register</h1>
                    <form
                        onSubmit={handleRegister}
                        className={styles['form']}
                    >
                        <input
                            type="text"
                            placeholder="Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            className={styles['input']}
                        />
                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className={styles['input']}
                        />
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className={styles['input']}
                        />
                        <input
                            type="password"
                            placeholder="Re-enter Password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                            className={styles['input']}
                        />
                        <select
                            value={userType}
                            onChange={(e) => setUserType(e.target.value)}
                            className={styles['select']}
                        >
                            <option value="investor">Investor</option>
                            <option value="startup">Startup</option>
                        </select>
                        <button
                            type="submit"
                            className={styles['button']}
                        >
                            Register
                        </button>
                    </form>
                    <p className={styles['message']}>{message}</p>
                    <p>
                        Already have an account?{' '}
                        <Link
                            href="/login"
                            className={styles['link']}
                        >
                            Login here
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
