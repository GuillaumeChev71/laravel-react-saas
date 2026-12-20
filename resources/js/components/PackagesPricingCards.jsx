import { usePage } from "@inertiajs/react";
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export default function PackagesPricingCards({ packages, features }) {
    const { csrf_token } = usePage().props;

    return (
        <section className="mt-8">
            <h2 className="text-2xl md:text-3xl font-semibold">
                The more credits you choose the bigger savings you will make.
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
                {packages.map((p) => (
                    <Card key={p.id}>
                        <CardHeader>
                            <CardTitle>{p.name}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-baseline gap-1">
                                <span className="text-4xl font-bold">
                                    ${p.price}
                                </span>
                                <span className="text-muted-foreground">
                                    /{p.credits} credits
                                </span>
                            </div>
                            <ul className="mt-4 space-y-2 text-left">
                                {features.map((feature) => (
                                    <li
                                        key={feature.id}
                                        className="flex items-center gap-2"
                                    >
                                        <Check className="size-4 mt-0.5 text-primary" />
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
