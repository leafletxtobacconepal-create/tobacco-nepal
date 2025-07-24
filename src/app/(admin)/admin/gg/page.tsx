'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

interface User {
    email: string;
}

interface VerifyResponse {
    user: User;
    message: string;
}

export default function DashboardPage() {
    const [data, setData] = useState<VerifyResponse | null>(null);
    const router = useRouter();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axios.get<VerifyResponse>(
                    `${process.env.NEXT_PUBLIC_API_URL}/api/admin/verify`,
                    {
                        withCredentials: true,
                    }
                );
                setData(res.data);
            } catch (err) {
                console.error('Dashboard: Verification failed:', err);
                router.push('/login');
            }
        };

        fetchData();
    }, [router]);

    if (!data) return <div>Loading...</div>;

    const handleLogout = async () => {
        try {
            await axios.post(
                `${process.env.NEXT_PUBLIC_API_URL}/api/admin/logout`,
                {},
                { withCredentials: true }
            );
            router.push('/login');
        } catch (err) {
            console.error('Logout failed:', err);
        }
    };

    return (
        <div>
            <h1>Admin Dashboard</h1>
            <p>Welcome, {data.user.email}</p>
            <button onClick={handleLogout}>Logout</button>
        </div>
    );
}
