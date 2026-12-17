import { Head, Link } from '@inertiajs/react';
import Layout from '../../layouts/Layout';

interface Property {
    id: number;
    title: string;
    price: number;
    status: string;
    address?: string;
    images?: Array<{ image_url: string }>;
}

export default function MyProperties({
    properties,
}: {
    properties: Property[];
}) {
    return (
        <Layout>
            <Head title="My Properties" />
            <div className="mx-auto max-w-6xl px-4 py-10">
                <div className="mb-6 flex items-center justify-between">
                    <h1 className="text-3xl font-bold">My Properties</h1>
                    <Link
                        href="/submit-property"
                        className="rounded bg-blue-900 px-5 py-2 text-white"
                    >
                        Add Property
                    </Link>
                </div>
                {properties.length === 0 ? (
                    <p className="text-gray-600">
                        You have not submitted any properties yet.
                    </p>
                ) : (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {properties.map((property) => (
                            <article
                                key={property.id}
                                className="rounded-lg bg-white p-5 shadow"
                            >
                                {property.images?.[0] && (
                                    <img
                                        src={property.images[0].image_url}
                                        alt={property.title}
                                        className="mb-4 h-40 w-full rounded object-cover"
                                    />
                                )}
                                <h2 className="text-xl font-semibold">
                                    {property.title}
                                </h2>
                                <p className="mt-2 text-gray-600">
                                    {property.address}
                                </p>
                                <p className="mt-2 font-bold">
                                    ZMW{' '}
                                    {Number(property.price).toLocaleString()}
                                </p>
                                <p className="mt-1 text-sm capitalize">
                                    {property.status}
                                </p>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </Layout>
    );
}
