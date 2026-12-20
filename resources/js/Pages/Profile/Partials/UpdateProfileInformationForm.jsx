import InputError from "@/components/InputError";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link, useForm, usePage } from "@inertiajs/react";

export default function UpdateProfileInformationForm({
    mustVerifyEmail,
    status,
    className = "",
}) {
    const user = usePage().props.auth.user;

    const { data, setData, patch, errors, processing, recentlySuccessful } =
        useForm({
            name: user.name,
            email: user.email,
        });

    const submit = (e) => {
        e.preventDefault();

        patch(route("profile.update"));
    };

    return (
        <form onSubmit={submit} className={className}>
            {status === "profile-updated" && (
                <Alert className="mb-6">
                    <AlertDescription>
                        Your profile has been updated.
                    </AlertDescription>
                </Alert>
            )}

            <div className="flex flex-col gap-2">
                <Label htmlFor="name">Name</Label>
                <Input
                    id="name"
                    value={data.name}
                    onChange={(e) => setData("name", e.target.value)}
                    required
                    autoComplete="name"
                />
                <InputError message={errors.name} />
            </div>

            <div className="mt-4 flex flex-col gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                    id="email"
                    type="email"
                    value={data.email}
                    onChange={(e) => setData("email", e.target.value)}
                    required
                    autoComplete="username"
                />
                <InputError message={errors.email} />
            </div>

            {mustVerifyEmail && user.email_verified_at === null && (
                <Alert className="mt-4">
                    <AlertDescription className="flex flex-col gap-3">
                        <p className="text-sm">
                            Your email address is unverified.
                        </p>
                        <Button asChild variant="outline" className="w-fit">
                            <Link
                                href={route("verification.send")}
                                method="post"
                            >
                                Click here to re-send verification email
                            </Link>
                        </Button>
                        {status === "verification-link-sent" && (
                            <p className="text-sm text-muted-foreground">
                                A new verification link has been sent
                            </p>
                        )}
                    </AlertDescription>
                </Alert>
            )}

            <div className="mt-6 flex items-center gap-4">
                <Button disabled={processing}>Save changes</Button>

                {recentlySuccessful && (
                    <p className="text-sm text-muted-foreground">Saved.</p>
                )}
            </div>
        </form>
    );
}
