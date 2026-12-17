import { Head } from '@inertiajs/react';
import Layout from '../../layouts/Layout';

export default function TwoFactorSettings({
    twoFactorEnabled,
}: {
    twoFactorEnabled: boolean;
    requiresConfirmation: boolean;
}) {
    return (
        <Layout>
            <Head title="Two-Factor Authentication" />
            <div className="mx-auto max-w-2xl px-4 py-12">
                <div className="rounded-lg bg-white p-8 shadow">
                    <h1 className="text-2xl font-bold">
                        Two-Factor Authentication
                    </h1>
                    <p className="mt-4 text-gray-700">
                        Two-factor authentication is{' '}
                        {twoFactorEnabled ? 'enabled' : 'not enabled'}.
                    </p>
                </div>
            </div>
        </Layout>
    );
}
