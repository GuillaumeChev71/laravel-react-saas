import { usePage } from "@inertiajs/react";
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function PackagesPricingCards({ packages, features }) {
    const { csrf_token } = usePage().props;

    const packs = packages.map((p) => ({
        ...p,
        rate: p.price / p.credits,
    }));
    const bestRate = Math.min(...packs.map((p) => p.rate));

    return (
        <section className="mt-8">
            <h2 className="text-2xl font-medium tracking-tight md:text-3xl">
                The more credits you choose the bigger savings you will make.
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
                {packs.map((p) => (
                    <Card
                        key={p.id}
                        className={cn(
                            "gap-4",
                            p.rate === bestRate && "border-primary",
                        )}
                    >
                        <CardHeader>
                            {p.rate === bestRate && (
                                <span className="text-sm text-primary">
                                    Best rate
                                </span>
                            )}
                            <CardTitle>{p.name}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-baseline gap-1">
                                <span className="text-4xl font-bold tracking-tight tabular-nums">
                                    ${p.price}
                                </span>
                            </div>
                            <p className="mt-1 text-muted-foreground tabular-nums">
                                {p.credits} credits · ${p.rate.toFixed(2)}{" "}
                                per credit
                            </p>
                            <ul className="mt-4 space-y-2 text-left text-muted-foreground">
                                {features.map((feature) => (
                                    <li
                                        key={feature.id}
                                        className="flex items-center gap-2"
                                    >
                                        <span
                                            aria-hidden="true"
                                            className="inline-block size-1.5 rounded-full bg-primary"
                                        />
                                        <span>{feature.name}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <form
                                action={route("credit.buy", p)}
                                method="post"
                                className="w-full"
                            >
                                <input
                                    type="hidden"
                                    name="_token"
                                    value={csrf_token}
                                    autoComplete="off"
                                />
                                <Button className="w-full">
                                    Get started
                                </Button>
                            </form>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </section>
    );
}
