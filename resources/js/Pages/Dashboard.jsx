import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, usePage } from "@inertiajs/react";
import {
    Card,
    CardFooter,
} from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const operators = {
    "feature2.index": "−",
};

function getOperator(feature) {
    return operators[feature.route_name] ?? "+";
}

export default function Dashboard({ usedFeatures }) {
    const user = usePage().props.auth.user;
    const previousUrl = usedFeatures.links?.prev;
    const nextUrl = usedFeatures.links?.next;

    return (
        <AuthenticatedLayout
            header={
                <h1 className="text-2xl font-semibold tracking-tight">
                    Dashboard
                </h1>
            }
        >
            <Head title="Dashboard" />

            <div className="max-w-7xl mx-auto flex flex-col gap-6">
                <Card className="flex flex-wrap items-baseline gap-4 p-6">
                    <span className="text-5xl leading-none font-medium tracking-tight tabular-nums md:text-6xl">
                        {user.available_credits}
                    </span>
                    <span className="text-lg text-muted-foreground">
                        credits left — top up anytime
                    </span>
                </Card>

                <Card>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Feature</TableHead>
                                <TableHead>Credits</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead>Additional Data</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {usedFeatures.data.map((usedFeature) => (
                                <TableRow key={usedFeature.id}>
                                    <TableCell className="font-medium">
                                        {usedFeature.feature.name}
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="secondary">
                                            {usedFeature.credits}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="outline">
                                            {usedFeature.feature.name}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>
                                        {usedFeature.created_at}
                                    </TableCell>
                                    <TableCell>
                                        {usedFeature.data.number1}{" "}
                                        {getOperator(usedFeature.feature)}{" "}
                                        {usedFeature.data.number2}
                                    </TableCell>
                                </TableRow>
                            ))}
                            {!usedFeatures.data.length && (
                                <TableRow>
                                    <TableCell
                                        colSpan={5}
                                        className="h-24 text-center text-muted-foreground"
                                    >
                                        You have not used any features yet
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                    <CardFooter className="justify-between">
                        {previousUrl ? (
                            <Button variant="ghost" size="sm" asChild>
                                <Link href={previousUrl}>Previous</Link>
                            </Button>
                        ) : (
                            <span className="opacity-50 px-2.5 py-1 text-sm">
                                Previous
                            </span>
                        )}
                        {nextUrl ? (
                            <Button variant="ghost" size="sm" asChild>
                                <Link href={nextUrl}>Next</Link>
                            </Button>
                        ) : (
                            <span className="opacity-50 px-2.5 py-1 text-sm">
                                Next
                            </span>
                        )}
                    </CardFooter>
                </Card>
            </div>
        </AuthenticatedLayout>
    );
}
