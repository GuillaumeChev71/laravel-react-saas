import AppLogo from "@/components/AppLogo";
import { Button } from "@/components/ui/button";
import { Head, Link, usePage } from "@inertiajs/react";

const facts = [
    {
        title: "Billing that exists",
        description:
            "Credit packs with Stripe Checkout, a signed webhook and a transaction trail. The dashboard spends credits per feature — you set the price.",
    },
    {
        title: "A stack you keep",
        description:
            "Laravel 13, React 19, Inertia, Tailwind v4, shadcn/ui, PostgreSQL in Docker, Pest. No exotic layer to unwind later.",
    },
    {
        title: "Tests that run",
        description:
            "Twenty-five Pest tests cover registration, password reset, profile and deletion — the parts templates usually skip.",
    },
];

export default function Welcome({ canLogin, canRegister }) {
    const user = usePage().props.auth?.user;

    return (
        <>
            <Head title="Welcome" />
            <div className="min-h-screen bg-background text-foreground">
                <section className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center gap-10 px-6 py-16">
                    <div className="flex flex-wrap items-baseline justify-between gap-4">
                        <h1 className="text-3xl font-medium tracking-tight text-balance md:text-6xl">
                            Laravel React SaaS
                        </h1>
                        <nav className="flex gap-6 text-muted-foreground">
                            {canLogin && (
                                <Link
                                    href={route("login")}
                                    className="hover:text-foreground"
                                >
                                    Log in
                                </Link>
                            )}
                            {canRegister && (
                                <Link
                                    href={route("register")}
                                    className="hover:text-foreground"
                                >
                                    Register
                                </Link>
                            )}
                        </nav>
                    </div>

                    <div className="flex flex-wrap items-baseline gap-5">
                        <span className="text-6xl leading-none font-medium tracking-tight tabular-nums md:text-[10rem]">
                            25
                        </span>
                        <span className="max-w-xs text-lg text-muted-foreground">
                            tests pass in 61 assertions, about 3 seconds
                        </span>
                    </div>

                    <div className="flex flex-wrap items-end justify-between gap-8">
                        <p className="max-w-xl text-lg text-balance text-muted-foreground">
                            Everything a paid SaaS needs,{" "}
                            <b className="font-medium text-foreground">
                                already wired
                            </b>
                            : auth, credits, Stripe checkout and webhooks,
                            dark-first shadcn screens. Clone,{" "}
                            <b className="font-medium text-foreground">
                                make up
                            </b>
                            , ship — the rest is your product.
                        </p>

                        <div className="flex flex-wrap gap-3">
                            {user ? (
                                <Button size="lg" asChild>
                                    <Link href={route("dashboard")}>
                                        Dashboard
                                    </Link>
                                </Button>
                            ) : (
                                <>
                                    {canRegister && (
                                        <Button size="lg" asChild>
                                            <Link href={route("register")}>
                                                Buy the kit
                                            </Link>
                                        </Button>
                                    )}
                                    {canLogin && (
                                        <Button
                                            variant="outline"
                                            size="lg"
                                            asChild
                                        >
                                            <Link href={route("login")}>
                                                See the dashboard
                                            </Link>
                                        </Button>
                                    )}
                                </>
                            )}
                        </div>
                    </div>
                </section>

                <section className="mx-auto max-w-6xl px-6 pb-16">
                    {facts.map((fact) => (
                        <div
                            key={fact.title}
                            className="grid gap-1 border-t border-border py-5 md:grid-cols-[minmax(9rem,14rem)_1fr] md:gap-6"
                        >
                            <h2 className="text-base font-medium">{fact.title}</h2>
                            <p className="m-0 text-muted-foreground">
                                {fact.description}
                            </p>
                        </div>
                    ))}
                </section>

                <footer className="mx-auto flex max-w-6xl items-baseline justify-between border-t border-border px-6 py-5 text-sm text-muted-foreground">
                    <AppLogo />
                    <span className="tabular-nums">v1.0</span>
                </footer>
            </div>
        </>
    );
}
