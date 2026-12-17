import { Head, useForm } from '@inertiajs/react';
import Layout from '../../layouts/Layout';

export default function BoardingHouseEdit({
    boardingHouse,
}: {
    boardingHouse: Record<string, unknown>;
}) {
    const { data, setData, put, processing, errors } = useForm({
        name: String(boardingHouse.name ?? ''),
        price_per_month: Number(boardingHouse.price_per_month ?? 0),
        rooms_available: Number(boardingHouse.rooms_available ?? 0),
        description: String(boardingHouse.description ?? ''),
    });

    return (
        <Layout>
            <Head title="Edit Boarding House" />
            <div className="mx-auto max-w-3xl px-4 py-10">
                <form
                    onSubmit={(event) => {
                        event.preventDefault();
                        put(
                            `/agent/boarding-houses/${String(boardingHouse.id)}`,
                        );
                    }}
                    className="space-y-5 rounded-lg bg-white p-8 shadow"
                >
                    <h1 className="text-2xl font-bold">Edit Boarding House</h1>
                    {(
                        [
                            ['name', 'Name'],
                            ['price_per_month', 'Monthly Price'],
                            ['rooms_available', 'Rooms Available'],
                            ['description', 'Description'],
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
                                        field === 'name' ||
                                            field === 'description'
                                            ? event.target.value
                                            : Number(event.target.value),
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
