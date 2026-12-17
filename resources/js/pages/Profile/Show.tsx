import { Head, Link } from '@inertiajs/react';
import { Mail, Phone, Shield } from 'lucide-react';
import Layout from '../../layouts/Layout';

interface ProfileShowProps {
    user: {
        id: number;
        name: string;
        email: string;
        phone?: string | null;
        role: 'admin' | 'agent' | 'student';
    };
}

export default function ProfileShow({ user }: ProfileShowProps) {
    return (
        <Layout>
            <Head title="Profile" />
            <div className="min-h-screen bg-gray-50 py-12">
                <div className="mx-auto max-w-3xl px-4">
                    <div className="rounded-lg bg-white p-8 shadow-lg">
                        <h1 className="mb-6 text-3xl font-bold text-gray-900">
                            My Profile
                        </h1>
                        <div className="space-y-4 text-gray-700">
                            <div className="flex items-center gap-3">
                                <Shield size={20} />
                                <span>{user.name}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Mail size={20} />
                                <span>{user.email}</span>
                            </div>
                            {user.phone && (
                                <div className="flex items-center gap-3">
                                    <Phone size={20} />
                                    <span>{user.phone}</span>
                                </div>
                            )}
                            <p className="text-sm capitalize">
                                Role: {user.role}
                            </p>
                        </div>
                        <Link
                            href="/settings/profile"
                            className="mt-6 inline-block rounded bg-[rgb(32,32,100)] px-5 py-2 text-white"
                        >
                            Edit Profile
                        </Link>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
