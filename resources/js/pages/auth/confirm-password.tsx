import { Head, useForm } from '@inertiajs/react';

export default function ConfirmPassword() {
    const { data, setData, post, processing, errors } = useForm({
        password: '',
    });

    return (
        <>
            <Head title="Confirm Password" />
            <form
                onSubmit={(event) => {
                    event.preventDefault();
                    post('/user/confirm-password');
                }}
                className="mx-auto mt-20 max-w-md space-y-4 rounded bg-white p-8 shadow"
            >
                <h1 className="text-2xl font-bold">Confirm Password</h1>
                <input
                    type="password"
                    value={data.password}
                    onChange={(event) =>
                        setData('password', event.target.value)
                    }
                    className="w-full rounded border px-3 py-2"
                    placeholder="Password"
                />
                {errors.password && (
                    <p className="text-sm text-red-600">{errors.password}</p>
                )}
                <button
                    disabled={processing}
                    className="rounded bg-blue-900 px-5 py-2 text-white"
                >
                    Confirm
                </button>
            </form>
        </>
    );
}
