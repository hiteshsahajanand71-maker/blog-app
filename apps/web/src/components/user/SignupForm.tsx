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


const formSchema = z.object({
  first_name: z
    .string()
    .min(2, "First name must be at least 2 characters.")
    .max(50),

  last_name: z
    .string()
    .min(2, "Last name must be at least 2 characters.")
    .max(50),

  email: z.string().email("Please enter a valid email address."),

  password: z
    .string()
    .min(8, "Password must be at least 8 characters."),
});


type SignupFormValues = z.infer<typeof formSchema>;


export function SignupForm() {
  const form = useForm<SignupFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      password: "",
    },
  });


  const signupMutation = useMutation({
    mutationFn: (data: SignupFormValues) =>
      api.userSignup(data),

    onSuccess: (result: any) => {
      console.log(result,'result')
      if (!result.user) {
        toast.error(result?.message || "Signup failed");
        return;
      }

      toast.success("Account created successfully", {
        description: `Welcome ${result.user.first_name}`,
      });

      form.reset();
    },

    onError: (error: Error) => {
      toast.error("Signup failed", {
        description: error.message,
      });
    },
  });


  function onSubmit(data: SignupFormValues) {
    signupMutation.mutate(data);
  }


  return (
    <Card className="w-full sm:max-w-md">
      <CardHeader>
        <CardTitle>Signup</CardTitle>

        <CardDescription>
          Create your account to continue.
        </CardDescription>
      </CardHeader>


      <CardContent>
        <form
          id="signup-form"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FieldGroup>

            <div className="grid grid-cols-2 gap-4">

              <Controller
                name="first_name"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>

                    <FieldLabel htmlFor="first_name">
                      First Name
                    </FieldLabel>

                    <Input
                      {...field}
                      id="first_name"
                      placeholder="John"
                      autoComplete="given-name"
                    />

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}

                  </Field>
                )}
              />


              <Controller
                name="last_name"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>

                    <FieldLabel htmlFor="last_name">
                      Last Name
                    </FieldLabel>

                    <Input
                      {...field}
                      id="last_name"
                      placeholder="Doe"
                      autoComplete="family-name"
                    />

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}

                  </Field>
                )}
              />

            </div>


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

                  <FieldLabel htmlFor="password">
                    Password
                  </FieldLabel>

                  <Input
                    {...field}
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    autoComplete="new-password"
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
          disabled={signupMutation.isPending}
        >
          Reset
        </Button>


        <Button
          type="submit"
          form="signup-form"
          disabled={signupMutation.isPending}
        >
          {signupMutation.isPending ? "Creating..." : "Signup"}
        </Button>

      </CardFooter>

    </Card>
  );
}