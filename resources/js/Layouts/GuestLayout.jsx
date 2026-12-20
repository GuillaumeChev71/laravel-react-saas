import AppLogo from "@/components/AppLogo";
import { Link } from "@inertiajs/react";

export default function GuestLayout({ children }) {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-muted/40 p-4 sm:p-6">
            <Link href="/">
                <AppLogo />
            </Link>
            <div className="w-full max-w-sm">{children}</div>
        </div>
    );
}
