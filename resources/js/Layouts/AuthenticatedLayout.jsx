import AppLogo from "@/components/AppLogo";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarInset,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar";
import { Link, router, usePage } from "@inertiajs/react";
import {
    Calculator,
    ChevronsUpDown,
    Coins,
    LayoutDashboard,
    LogOut,
    Minus,
    User,
} from "lucide-react";

const navItems = [
    {
        title: "Dashboard",
        href: () => route("dashboard"),
        active: () => route().current("dashboard"),
        icon: LayoutDashboard,
    },
    {
        title: "Feature 1",
        href: () => route("feature1.index"),
        active: () => route().current("feature1.*"),
        icon: Calculator,
    },
    {
        title: "Feature 2",
        href: () => route("feature2.index"),
        active: () => route().current("feature2.*"),
        icon: Minus,
    },
    {
        title: "Buy Credits",
        href: () => route("credit.index"),
        active: () => route().current("credit.*"),
        icon: Coins,
    },
];

export default function AuthenticatedLayout({ header, children }) {
    const user = usePage().props.auth.user;
    const availableCredits = user.available_credits;
    const initials = user.name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    return (
        <SidebarProvider>
            <Sidebar collapsible="icon">
                <SidebarHeader>
                    <SidebarMenu>
                        <SidebarMenuItem>
                            <SidebarMenuButton size="lg" asChild>
                                <Link href="/">
                                    <AppLogo />
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    </SidebarMenu>
                </SidebarHeader>

                <SidebarContent>
                    <SidebarGroup>
                        <SidebarGroupLabel>Platform</SidebarGroupLabel>
                        <SidebarGroupContent>
                            <SidebarMenu>
                                {navItems.map((item) => (
                                    <SidebarMenuItem key={item.title}>
                                        <SidebarMenuButton
                                            asChild
                                            isActive={item.active()}
                                            tooltip={item.title}
                                        >
                                            <Link href={item.href()}>
                                                <item.icon />
                                                <span>{item.title}</span>
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                ))}
                            </SidebarMenu>
                        </SidebarGroupContent>
                    </SidebarGroup>
                </SidebarContent>

                <SidebarFooter>
                    <SidebarMenu>
                        <SidebarMenuItem>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <SidebarMenuButton
                                        size="lg"
                                        className="data-[state=open]:bg-sidebar-accent"
                                    >
                                        <Avatar className="size-8">
                                            <AvatarFallback>
                                                {initials}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className="grid flex-1 leading-none text-left">
                                            <span className="truncate text-sm font-medium">
                                                {user.name}
                                            </span>
                                            <span className="truncate text-xs text-muted-foreground">
                                                {user.email}
                                            </span>
                                        </div>
                                        <ChevronsUpDown className="ml-auto size-4" />
                                    </SidebarMenuButton>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent
                                    side="top"
                                    align="start"
                                    className="w-(--radix-dropdown-menu-trigger-width)"
                                >
                                    <DropdownMenuLabel>
                                        {user.name}
                                    </DropdownMenuLabel>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem asChild>
                                        <Link href={route("profile.edit")}>
                                            <User />
                                            Profile
                                        </Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem
                                        onSelect={() =>
                                            router.post(route("logout"))
                                        }
                                    >
                                        <LogOut />
                                        Log Out
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </SidebarMenuItem>
                    </SidebarMenu>
                </SidebarFooter>
            </Sidebar>

            <SidebarInset>
                <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-2 border-b bg-background px-4">
                    <SidebarTrigger className="-ml-1" />
                    <Separator
                        orientation="vertical"
                        className="mr-2 h-4"
                    />
                    <div className="ml-auto flex items-center gap-2">
                        <Badge
                            variant="outline"
                            className="h-8 min-w-24 justify-center gap-1.5"
                        >
                            <Coins className="size-3.5" />
                            {availableCredits} credits
                        </Badge>
                        <Button
                            asChild
                            size="sm"
                            variant="outline"
                            className="h-8 min-w-24"
                        >
                            <Link href={route("credit.index")}>
                                Get More
                            </Link>
                        </Button>
                    </div>
                </header>

                {header && (
                    <div className="flex flex-col gap-2 px-4 py-6 sm:px-6 lg:px-8">
                        {header}
                    </div>
                )}

                <main className="flex-1 px-4 pb-10 sm:px-6 lg:px-8">
                    {children}
                </main>
            </SidebarInset>
        </SidebarProvider>
    );
}
