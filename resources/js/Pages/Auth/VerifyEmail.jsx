import { Alert, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import GuestLayout from "@/Layouts/GuestLayout";
import { Head, Link, useForm } from "@inertiajs/react";

export default function VerifyEmail({ status }) {
    const { post, processing } = useForm({});

    const submit = (e) => {
        e.preventDefault();

        post(route("verification.send"));
    };

    return (
        <GuestLayout>
            <Head title="Email Verification" />

            <Card>
                <CardHeader>
                    <CardTitle>Verify email</CardTitle>
                    <CardDescription>
                        Thanks for signing up! Before getting started, could
                        you verify your email address by clicking on the link
                        we just emailed to you? If you didn't receive the
                        email, we will gladly send you another.
                    </CardDescription>
                </CardHeader>

                <CardContent className="flex flex-col gap-4">
                    {status === "verification-link-sent" && (
                        <Alert>
                            <AlertTitle>
                                A new verification link has been sent to the
                                email address you provided during registration.
                            </AlertTitle>
                        </Alert>
                    )}

                    <form onSubmit={submit}>
                        <div className="flex items-center justify-between">
                            <Button type="submit" disabled={processing}>
                                Resend Verification Email
                            </Button>

                            <Button variant="outline" asChild>
                                <Link href={route("logout")} method="post" as="button">
                                    Log Out
                                </Link>
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </GuestLayout>
    );
}
