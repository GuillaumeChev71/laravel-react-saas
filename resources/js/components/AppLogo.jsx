import { Zap } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AppLogo({ className }) {
    return (
        <div className={cn("flex items-center gap-2.5", className)}>
            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Zap className="size-4" />
            </div>
            <span className="text-lg font-semibold tracking-tight">
                Laravel React SaaS
            </span>
        </div>
    );
}
