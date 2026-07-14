import { SignupForm } from "@/components/user/SignupForm"

export default function UserLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight">
            Admin Portal Login
          </h1>
          <p className="text-muted-foreground">
            Sign in to your administrator account.
          </p>
        </div>
        <SignupForm />
      </div>
    </main>
  )
}