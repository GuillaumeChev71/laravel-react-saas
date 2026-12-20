import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import { Alert } from "@/components/ui/alert";
import { Card, CardContent } from "@/components/ui/card";
import { Coins } from "lucide-react";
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

                <Card>
                    <CardContent className="flex flex-col items-center justify-center gap-2 p-8">
                        <Coins className="size-12 text-muted-foreground" />
                        <p>
                            You have {availableCredits} credits.
                        </p>
                    </CardContent>
                </Card>

                <PackagesPricingCards
                    packages={packages.data}
                    features={features.data}
                />
            </div>
        </AuthenticatedLayout>
    );
}
