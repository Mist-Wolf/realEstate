import { Head, useForm } from '@inertiajs/react';

export default function ResetPassword({
    email,
    token,
}: {
    email: string;
    token: string;
}) {
    const { data, setData, post, processing, errors } = useForm({
        email,
        password: '',
        password_confirmation: '',
        token,
    });
    return (
        <>
            <Head title="Reset Password" />
            <form
                onSubmit={(event) => {
                    event.preventDefault();
                    post('/reset-password');
                }}
                className="mx-auto mt-20 max-w-md space-y-4 rounded bg-white p-8 shadow"
            >
                <h1 className="text-2xl font-bold">Reset Password</h1>
                <input
                    type="email"
                    value={data.email}
                    onChange={(event) => setData('email', event.target.value)}
                    className="w-full rounded border px-3 py-2"
                />
                <input
                    type="password"
                    value={data.password}
                    onChange={(event) =>
                        setData('password', event.target.value)
                    }
                    className="w-full rounded border px-3 py-2"
                    placeholder="New password"
                />
                <input
                    type="password"
                    value={data.password_confirmation}
                    onChange={(event) =>
                        setData('password_confirmation', event.target.value)
                    }
                    className="w-full rounded border px-3 py-2"
                    placeholder="Confirm password"
                />
                {errors.password && (
                    <p className="text-sm text-red-600">{errors.password}</p>
                )}
                <button
                    disabled={processing}
                    className="rounded bg-blue-900 px-5 py-2 text-white"
                >
                    Reset Password
                </button>
            </form>
        </>
    );
}
