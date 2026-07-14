import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";
import { useMutation } from "@tanstack/react-query";

import { api } from "@/utils/api";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";


const formSchema = z.object({
    email: z.string().email("Please enter a valid email address."),
    password: z
        .string()
        .min(8, "Password must be at least 8 characters."),
});


type LoginFormValues = z.infer<typeof formSchema>;


export function UserLoginForm() {

    const navigate = useNavigate();

    const form = useForm<LoginFormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });


    const loginMutation = useMutation({
        mutationFn: (data: LoginFormValues) =>
            api.userLogin(data.email, data.password),

        onSuccess: (result: any) => {
            if (!result.user) {
                toast.error(result.message || "Invalid email or password");
                return;
            }

            toast.success("Login successful", {
                description: `Welcome ${result.user.first_name}`,
            });

            form.reset();

            // Optional:
            // navigate("/user/list");
        },

        onError: (error: Error) => {
            toast.error("Login failed", {
                description: error.message,
            });
        },
    });


    function onSubmit(data: LoginFormValues) {
        loginMutation.mutate(data);
    }


    return (
        <Card className="w-full sm:max-w-md">

            <CardHeader>
                <CardTitle>Login</CardTitle>

                <CardDescription>
                    Enter your details to continue.
                </CardDescription>
            </CardHeader>


            <CardContent>

                <form
                    id="login-form"
                    onSubmit={form.handleSubmit(onSubmit)}
                >

                    <FieldGroup>

                        <Controller
                            name="email"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>

                                    <FieldLabel htmlFor="email">
                                        Email
                                    </FieldLabel>

                                    <Input
                                        {...field}
                                        id="email"
                                        type="email"
                                        placeholder="john@example.com"
                                        autoComplete="email"
                                    />

                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}

                                </Field>
                            )}
                        />


                        <Controller
                            name="password"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>

                                    <div className="mb-2 flex items-center justify-between">

                                        <FieldLabel htmlFor="password">
                                            Password
                                        </FieldLabel>

                                        <button
                                            type="button"
                                            className="text-sm text-primary hover:underline"
                                        >
                                            Forgot Password?
                                        </button>

                                    </div>


                                    <Input
                                        {...field}
                                        id="password"
                                        type="password"
                                        placeholder="••••••••"
                                        autoComplete="current-password"
                                    />


                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}

                                </Field>
                            )}
                        />

                    </FieldGroup>

                </form>

            </CardContent>


            <CardFooter className="flex justify-between">

                <Button
                    type="button"
                    variant="outline"
                    onClick={() => form.reset()}
                    disabled={loginMutation.isPending}
                >
                    Reset
                </Button>


                <Button
                    type="submit"
                    form="login-form"
                    disabled={loginMutation.isPending}
                    className="bg-primary text-primary-foreground hover:bg-primary/90 cursor-pointer"
                >
                    {loginMutation.isPending ? "Logging in..." : "Login"}
                </Button>
            </CardFooter>
            <div className="flex justify-between">
                <div className="mt-2 ml-2">New here?!</div>
                <Button
                    type="button"
                    variant="secondary"
                    className="mb-4 mr-2 cursor-pointer"
                    onClick={() => {
                        navigate("/signup");
                    }}
                >
                    Sign Up
                </Button>
            </div>

        </Card>
    );
}