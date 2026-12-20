import AppLogo from "@/components/AppLogo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Head, Link, usePage } from "@inertiajs/react";
import { Coins, ShieldCheck, Zap } from "lucide-react";

const features = [
    {
        icon: Zap,
        title: "Fast by default",
        description:
            "Vite-powered React pages with instant hot module replacement and snappy Inertia navigation, straight out of the box.",
    },
    {
        icon: ShieldCheck,
        title: "Secure authentication",
        description:
            "Battle-tested login, registration, email verification and password reset flows, wired up and ready to go.",
    },
    {
        icon: Coins,
        title: "Credit-based billing",
        description:
            "A built-in credits system ready for usage-based pricing — top up, spend and track usage in one place.",
    },
];

export default function Welcome({ canLogin, canRegister }) {
    const user = usePage().props.auth?.user;

    return (
        <>
            <Head title="Welcome" />
            <div className="min-h-screen bg-background text-foreground">
                <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
                    <AppLogo />

                    <nav className="flex items-center gap-2">
                        {canLogin && (
                            <Button variant="ghost" asChild>
                                <Link href={route("login")}>Log in</Link>
                            </Button>
                        )}

                        {canRegister && (
                            <Button asChild>
                                <Link href={route("register")}>
                                    Create account
                                </Link>
                            </Button>
                        )}
                    </nav>
                </header>

                <main>
                    <section className="mx-auto flex max-w-6xl flex-col items-center px-6 py-32 text-center">
                        <Badge variant="outline">v1.0</Badge>

                        <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-6xl">
                            Ship your SaaS in minutes, not months
                        </h1>

                        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
                            Laravel React SaaS is a production-ready starter
                            kit with authentication, credits-based billing and a
                            beautiful shadcn/ui interface.
                        </p>

                        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                            {user ? (
                                <Button size="lg" asChild>
                                    <Link href={route("dashboard")}>
                                        Dashboard
                                    </Link>
                                </Button>
                            ) : (
                                canLogin &&
                                canRegister && (
                                    <>
                                        <Button size="lg" asChild>
                                            <Link href={route("register")}>
                                                Get Started
                                            </Link>
                                        </Button>

                                        <Button
                                            variant="outline"
                                            size="lg"
                                            asChild
                                        >
                                            <Link href={route("login")}>
                                                Already have an account? Log in
                                            </Link>
                                        </Button>
                                    </>
                                )
                            )}
                        </div>
                    </section>

                    <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-24 md:grid-cols-3">
                        {features.map((feature) => (
                            <Card key={feature.title}>
                                <CardHeader>
                                    <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                        <feature.icon className="size-5" />
                                    </div>
                                    <CardTitle>{feature.title}</CardTitle>
                                    <CardDescription>
                                        {feature.description}
                                    </CardDescription>
                                </CardHeader>
                            </Card>
                        ))}
                    </section>
                </main>
            </div>
        </>
    );
}
