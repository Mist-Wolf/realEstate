import { Head, useForm } from '@inertiajs/react';
import Layout from '../../layouts/Layout';

export default function PasswordSettings() {
    const { data, setData, put, processing, errors } = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    return (
        <Layout>
            <Head title="Password Settings" />
            <div className="mx-auto max-w-xl px-4 py-12">
                <form
                    onSubmit={(event) => {
                        event.preventDefault();
                        put('/settings/password');
                    }}
                    className="space-y-5 rounded-lg bg-white p-8 shadow"
                >
                    <h1 className="text-2xl font-bold">Update Password</h1>
                    {(
                        [
                            ['current_password', 'Current Password'],
                            ['password', 'New Password'],
                            ['password_confirmation', 'Confirm Password'],
                        ] as Array<[keyof typeof data, string]>
                    ).map(([field, label]) => (
                        <div key={field}>
                            <label className="mb-1 block" htmlFor={field}>
                                {label}
                            </label>
                            <input
                                id={field}
                                type="password"
                                value={data[field as keyof typeof data]}
                                onChange={(event) =>
                                    setData(
                                        field as keyof typeof data,
                                        event.target.value,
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
                        Update Password
                    </button>
                </form>
            </div>
        </Layout>
    );
}
