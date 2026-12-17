import { Head, useForm } from '@inertiajs/react';
import Layout from '../../layouts/Layout';

export default function PropertyEdit({
    property,
}: {
    property: Record<string, unknown>;
}) {
    const { data, setData, put, processing, errors } = useForm({
        title: String(property.title ?? ''),
        description: String(property.description ?? ''),
        price: Number(property.price ?? 0),
        address: String(property.address ?? ''),
        status: String(property.status ?? 'available'),
    });

    return (
        <Layout>
            <Head title="Edit Property" />
            <div className="mx-auto max-w-3xl px-4 py-10">
                <form
                    onSubmit={(event) => {
                        event.preventDefault();
                        put(`/agent/properties/${String(property.id)}`);
                    }}
                    className="space-y-5 rounded-lg bg-white p-8 shadow"
                >
                    <h1 className="text-2xl font-bold">Edit Property</h1>
                    {(
                        [
                            ['title', 'Title'],
                            ['description', 'Description'],
                            ['address', 'Address'],
                            ['price', 'Price'],
                            ['status', 'Status'],
                        ] as const
                    ).map(([field, label]) => (
                        <div key={field}>
                            <label className="mb-1 block" htmlFor={field}>
                                {label}
                            </label>
                            <input
                                id={field}
                                value={String(data[field] ?? '')}
                                onChange={(event) =>
                                    setData(
                                        field,
                                        field === 'price'
                                            ? Number(event.target.value)
                                            : event.target.value,
                                    )
                                }
                                className="w-full rounded border px-3 py-2"
                            />
                            {errors[field] && (
                                <p className="text-sm text-red-600">
                                    {errors[field]}
                                </p>
                            )}
                        </div>
                    ))}
                    <button
                        disabled={processing}
                        className="rounded bg-blue-900 px-5 py-2 text-white"
                    >
                        Save
                    </button>
                </form>
            </div>
        </Layout>
    );
}
