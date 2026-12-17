import { Head, useForm } from '@inertiajs/react';
import Layout from '../../layouts/Layout';

export default function ProfileSettings({
    user,
}: {
    user: { id: number; name: string; email: string; phone?: string | null };
}) {
    const {
        data,
        setData,
        patch,
        delete: destroy,
        processing,
        errors,
    } = useForm({
        name: user.name,
        email: user.email,
        phone: user.phone ?? '',
        password: '',
    });

    return (
        <Layout>
            <Head title="Profile Settings" />
            <div className="mx-auto max-w-2xl px-4 py-12">
                <form
                    onSubmit={(event) => {
                        event.preventDefault();
                        patch('/settings/profile');
                    }}
                    className="space-y-5 rounded-lg bg-white p-8 shadow"
                >
                    <h1 className="text-2xl font-bold">Profile Settings</h1>
                    {(['name', 'email', 'phone'] as const).map((field) => (
                        <div key={field}>
                            <label
                                className="mb-1 block capitalize"
                                htmlFor={field}
                            >
                                {field}
                            </label>
                            <input
                                id={field}
                                type={field === 'email' ? 'email' : 'text'}
                                value={data[field]}
                                onChange={(event) =>
                                    setData(field, event.target.value)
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

                <form
                    onSubmit={(event) => event.preventDefault()}
                    className="mt-8 rounded-lg border border-red-200 bg-white p-8"
                >
                    <h2 className="text-xl font-bold text-red-700">
                        Delete Account
                    </h2>
                    <p className="mt-2 text-sm text-gray-600">
                        This permanently removes your account.
                    </p>
                    <input
                        type="password"
                        placeholder="Password"
                        value={data.password}
                        onChange={(event) =>
                            setData('password', event.target.value)
                        }
                        className="mt-4 w-full rounded border px-3 py-2"
                    />
                    <button
                        type="button"
                        disabled={processing}
                        onClick={() => destroy('/settings/profile')}
                        className="mt-4 rounded bg-red-700 px-5 py-2 text-white"
                    >
                        Delete Account
                    </button>
                </form>
            </div>
        </Layout>
    );
}
