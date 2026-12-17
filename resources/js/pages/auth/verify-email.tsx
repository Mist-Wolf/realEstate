import { Head, useForm } from '@inertiajs/react';

export default function VerifyEmail({ status }: { status?: string }) {
    const { post, processing } = useForm({});
    return (
        <>
            <Head title="Verify Email" />
            <div className="mx-auto mt-20 max-w-md rounded bg-white p-8 shadow">
                <h1 className="text-2xl font-bold">Verify Your Email</h1>
                {status && <p className="mt-3 text-green-700">{status}</p>}
                <button
                    type="button"
                    disabled={processing}
                    onClick={() => post('/email/verification-notification')}
                    className="mt-5 rounded bg-blue-900 px-5 py-2 text-white"
                >
                    Resend Verification Email
                </button>
            </div>
        </>
    );
}
