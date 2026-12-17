import HeadingSmall from '@/components/heading-small';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useForm } from '@inertiajs/react';
import { useRef } from 'react';

export default function DeleteUser() {
    const passwordInput = useRef<HTMLInputElement>(null);
    const {
        data,
        setData,
        delete: destroy,
        processing,
        errors,
        reset,
    } = useForm({ password: '' });

    return (
        <div className="space-y-6">
            <HeadingSmall
                title="Delete account"
                description="Delete your account and all of its resources"
            />
            <div className="space-y-4 rounded-lg border-0 bg-gradient-to-r from-[#0a4d68] to-[#001730] p-4 text-white shadow">
                <div className="relative space-y-0.5">
                    <p className="font-medium text-white">Warning</p>
                    <p className="text-sm text-white/90">
                        Please proceed with caution, this cannot be undone.
                    </p>
                </div>

                <Dialog>
                    <DialogTrigger asChild>
                        <Button
                            variant="destructive"
                            data-test="delete-user-button"
                        >
                            Delete account
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-gradient-to-r from-[#0a4d68] to-[#001730] text-white">
                        <DialogTitle className="text-white">
                            Are you sure you want to delete your account?
                        </DialogTitle>
                        <DialogDescription className="text-white/90">
                            Once your account is deleted, all of its resources
                            and data will also be permanently deleted. Please
                            enter your password to confirm you would like to
                            permanently delete your account.
                        </DialogDescription>

                        <form
                            onSubmit={(event) => {
                                event.preventDefault();
                                destroy('/settings/profile', {
                                    preserveScroll: true,
                                    onError: () =>
                                        passwordInput.current?.focus(),
                                });
                            }}
                            className="space-y-6"
                        >
                            <div className="grid gap-2">
                                <Label htmlFor="password" className="sr-only">
                                    Password
                                </Label>

                                <Input
                                    id="password"
                                    type="password"
                                    name="password"
                                    value={data.password}
                                    onChange={(event) =>
                                        setData('password', event.target.value)
                                    }
                                    ref={passwordInput}
                                    placeholder="Password"
                                    autoComplete="current-password"
                                    className="border-white/20 bg-[#002347] text-white placeholder-white/70 focus:border-white/50"
                                />

                                <InputError
                                    message={errors.password}
                                    className="text-red-200"
                                />
                            </div>

                            <DialogFooter className="gap-2">
                                <DialogClose asChild>
                                    <Button
                                        variant="secondary"
                                        onClick={() => reset()}
                                        className="bg-white text-[#0a4d68] hover:bg-gray-100"
                                    >
                                        Cancel
                                    </Button>
                                </DialogClose>

                                <Button
                                    variant="destructive"
                                    disabled={processing}
                                    asChild
                                    className="bg-red-600 text-white hover:bg-red-700"
                                >
                                    <button
                                        type="submit"
                                        data-test="confirm-delete-user-button"
                                    >
                                        Delete account
                                    </button>
                                </Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>
        </div>
    );
}
