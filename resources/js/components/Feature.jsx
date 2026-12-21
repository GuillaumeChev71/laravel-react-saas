import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, usePage } from "@inertiajs/react";
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Lock } from "lucide-react";

export default function Feature({ feature, answer, children }) {
    const { auth } = usePage().props;

    const availableCredits = auth.user.available_credits;

    const isLocked =
        availableCredits !== null &&
        feature.required_credits > availableCredits;

    return (
        <AuthenticatedLayout
            header={
                <h1 className="text-2xl font-semibold tracking-tight">
                    {feature.name}
                </h1>
            }
        >
            <Head title={feature.name} />

            <div className="max-w-2xl mx-auto">
                {answer !== null && (
                    <Card className="mb-4 flex flex-wrap items-baseline gap-4 p-6">
                        <span className="text-5xl leading-none font-medium tracking-tight tabular-nums md:text-6xl">
                            {answer}
                        </span>
                        <span className="text-lg text-muted-foreground">
                            result of the calculation —{" "}
                            {feature.required_credits}{" "}
                            {feature.required_credits > 1 ? "credits" : "credit"}{" "}
                            per run
                        </span>
                    </Card>
                )}

                <Card>
                    <CardHeader>
                        <CardTitle>{feature.name}</CardTitle>
                        <CardDescription>
                            {feature.description}
                        </CardDescription>
                        <CardAction>
                            <Badge>
                                Requires {feature.required_credits} credits
                            </Badge>
                        </CardAction>
                    </CardHeader>
                    <CardContent className="relative">
                        {isLocked && (
                            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 rounded-b-xl bg-background/70 backdrop-blur-sm p-4 text-center">
                                <Lock className="size-12 text-muted-foreground" />
                                <div>
                                    You do not have enough credits to use this
                                    feature.
                                </div>
                                <Button variant="outline" size="sm" asChild>
                                    <Link href={route("credit.index")}>
                                        Buy more credits
                                    </Link>
                                </Button>
                            </div>
                        )}
                        {children}
                    </CardContent>
                </Card>
            </div>
        </AuthenticatedLayout>
    );
}
