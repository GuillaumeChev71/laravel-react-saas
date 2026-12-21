import { cn } from "@/lib/utils";

export default function AppLogo({ className }) {
    return (
        <span className={cn("text-lg font-medium tracking-tight", className)}>
            Laravel React SaaS
        </span>
    );
}
