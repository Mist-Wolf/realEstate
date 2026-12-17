import { Head, useForm } from '@inertiajs/react';

export default function ForgotPassword({ status }: { status?: string }) {
    const { data, setData, post, processing, errors } = useForm({ email: '' });
    return (
        <>
            <Head title="Forgot Password" />
            <form
                onSubmit={(event) => {
                    event.preventDefault();
                    post('/forgot-password');
                }}
                className="mx-auto mt-20 max-w-md space-y-4 rounded bg-white p-8 shadow"
            >
                <h1 className="text-2xl font-bold">Forgot Password</h1>
                {status && <p className="text-green-700">{status}</p>}
                <input
                    type="email"
                    value={data.email}
                    onChange={(event) => setData('email', event.target.value)}
                    className="w-full rounded border px-3 py-2"
                    placeholder="Email"
                />
                {errors.email && (
                    <p className="text-sm text-red-600">{errors.email}</p>
                )}
                <button
                    disabled={processing}
                    className="rounded bg-blue-900 px-5 py-2 text-white"
                >
                    Send Reset Link
                </button>
            </form>
        </>
    );
}
