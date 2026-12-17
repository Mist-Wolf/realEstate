import { Head, useForm } from '@inertiajs/react';

export default function TwoFactorChallenge() {
    const { data, setData, post, processing, errors } = useForm({
        code: '',
        recovery_code: '',
    });
    return (
        <>
            <Head title="Two-Factor Challenge" />
            <form
                onSubmit={(event) => {
                    event.preventDefault();
                    post('/two-factor-challenge');
                }}
                className="mx-auto mt-20 max-w-md space-y-4 rounded bg-white p-8 shadow"
            >
                <h1 className="text-2xl font-bold">Two-Factor Challenge</h1>
                <input
                    type="text"
                    value={data.code}
                    onChange={(event) => setData('code', event.target.value)}
                    className="w-full rounded border px-3 py-2"
                    placeholder="Authentication code"
                />
                {errors.code && (
                    <p className="text-sm text-red-600">{errors.code}</p>
                )}
                <button
                    disabled={processing}
                    className="rounded bg-blue-900 px-5 py-2 text-white"
                >
                    Verify
                </button>
            </form>
        </>
    );
}
