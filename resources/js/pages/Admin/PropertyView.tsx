import { Head, Link } from '@inertiajs/react';
import AdminLayout from '../../layouts/AdminLayout';

export default function PropertyView({
    property,
}: {
    property: Record<string, unknown>;
}) {
    return (
        <AdminLayout>
            <Head title="Property Details" />
            <div className="p-8">
                <h1 className="text-3xl font-bold text-white">
                    {String(property.title ?? 'Property')}
                </h1>
                <p className="mt-4 text-gray-300">
                    {String(property.description ?? '')}
                </p>
                <Link
                    href="/admin/properties"
                    className="mt-6 inline-block rounded bg-blue-600 px-5 py-2 text-white"
                >
                    Back to Properties
                </Link>
            </div>
        </AdminLayout>
    );
}
