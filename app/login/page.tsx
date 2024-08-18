'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import styles from './login.module.css';
import Image from 'next/image';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();

        const res = await fetch('/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        });

        const data = await res.json();

        if (res.status === 200) {
            setMessage('Login successful!');
            router.push('/dashboard');
        } else {
            setMessage(`Error: ${data.error}`);
        }
    };

    return (
        <div className={styles['page-container']}>
            <div className={styles['container-top']}>
                <Image
                    className={styles['image']}
                    src="/images/title.png"
                    alt=""
                    width={526}
                    height={209}
                />
            </div>
            <div className={styles['row-container']}>
                <div className={styles['container']}>
                    <div className={styles['form-container']}>
                        <h1 className="text-2xl mb-6">Login</h1>
                        <form
                            onSubmit={handleLogin}
                            className={styles['form']}
                        >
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
                            <button
                                type="submit"
                                className={styles['button']}
                            >
                                Login
                            </button>
                        </form>
                        <p className={styles['message']}>{message}</p>
                        <p>
                            Not already registered?{' '}
                            <Link
                                href="/register"
                                className={styles['link']}
                            >
                                Register here
                            </Link>
                        </p>
                    </div>
                </div>
                <div className={styles['separator']}>
                    <></>
                </div>
                <div className={styles['image-container']}>
                    <Image
                        className={styles['image-right']}
                        src="/images/right-aligned.png"
                        alt=""
                        width={696}
                        height={285}
                    />
                </div>
            </div>
        </div>
    );
}
