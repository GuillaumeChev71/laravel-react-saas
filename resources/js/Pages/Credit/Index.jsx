import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import { Alert } from "@/components/ui/alert";
import { Card } from "@/components/ui/card";
import PackagesPricingCards from "@/components/PackagesPricingCards";

export default function Index({ auth, packages, features, success, error }) {
    const availableCredits = auth.user.available_credits;

    return (
        <AuthenticatedLayout
            header={
                <h1 className="text-2xl font-semibold tracking-tight">
                    Your Credits
                </h1>
            }
        >
            <Head title="Your Credits" />

            <div className="max-w-7xl mx-auto">
                {success && <Alert className="mb-4">{success}</Alert>}
                {error && (
                    <Alert variant="destructive" className="mb-4">
                        {error}
                    </Alert>
                )}

                <Card className="flex flex-wrap items-baseline gap-4 p-6">
                    <span className="text-5xl leading-none font-medium tracking-tight tabular-nums md:text-6xl">
                        {availableCredits}
                    </span>
                    <span className="text-lg text-muted-foreground">
                        credits left — checkout by Stripe, credited by webhook
                    </span>
                </Card>

                <PackagesPricingCards
                    packages={packages.data}
                    features={features.data}
                />
            </div>
        </AuthenticatedLayout>
    );
}
