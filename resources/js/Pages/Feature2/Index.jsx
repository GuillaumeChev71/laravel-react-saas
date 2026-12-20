import { useForm } from "@inertiajs/react";
import Feature from "@/components/Feature";
import InputError from "@/components/InputError";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function Index({ feature, answer }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        number1: "",
        number2: "",
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("feature2.calculate"), {
            onSuccess: () => reset(),
        });
    };

    return (
        <Feature feature={feature} answer={answer}>
            <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                    <Label htmlFor="number1">Number 1</Label>
                    <Input
                        id="number1"
                        type="text"
                        name="number1"
                        value={data.number1}
                        onChange={(e) => setData("number1", e.target.value)}
                    />
                    <InputError message={errors.number1} />
                </div>

                <div className="flex flex-col gap-2">
                    <Label htmlFor="number2">Number 2</Label>
                    <Input
                        id="number2"
                        type="text"
                        name="number2"
                        value={data.number2}
                        onChange={(e) => setData("number2", e.target.value)}
                    />
                    <InputError message={errors.number2} />
                </div>

                <div className="sm:col-span-2">
                    <Button
                        type="submit"
                        className="w-full sm:w-auto"
                        disabled={processing}
                    >
                        Calculate
                    </Button>
                </div>
            </form>
        </Feature>
    );
}
