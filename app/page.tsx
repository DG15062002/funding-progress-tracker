'use client';

import useSWR from 'swr';
import Sidebar from './Sidebar/sidebar';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function Home() {
  const { data, error } = useSWR('/api/dashboard', fetcher);

  if (error) return <div>Failed to load</div>;
  if (!data) return <div>Loading...</div>;

  console.log(data);

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar />
      <main style={{ flex: 1, padding: '20px' }}>
        <h1>Hello!</h1>
        <ul>Login Page and other components</ul>
      </main>
    </div>
  );
}
