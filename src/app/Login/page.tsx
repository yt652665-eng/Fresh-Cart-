"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";

import {
  Mail,
  Lock,
  LogIn,
  Eye,
  EyeOff,
  ShoppingCart,
  CheckCircle2,
} from "lucide-react";

import { signIn } from "next-auth/react";

import { Input } from "@/components/ui/input";

import {
  Field,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";

type LoginFormValues = {
  email: string;
  password: string;
};

export default function Login() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { control, handleSubmit } = useForm<LoginFormValues>({
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  
async function SubmitForm(data: LoginFormValues) {
  setErrorMessage("");
  setIsLoading(true);

  try {
    const response = await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirect: false,
      callbackUrl: "/",
    });


    console.log("NextAuth login response:", response);

    if (!response || response.error || !response.ok) {
      setErrorMessage(
        response?.error === "CredentialsSignin"
          ? "Email or password is incorrect."
          : `Login failed: ${response?.error || "Unknown error"}`
      );
      return;
    }

    router.push(response.url || "/");
    router.refresh();
  } catch (error) {
    console.error("Login error:", error);

    if (error instanceof Error) {
      console.error("Error stack:", error.stack);
    }

    setErrorMessage("Something went wrong. Check the browser console.");
  } finally {
    setIsLoading(false);
  }
}


  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10 text-gray-900">
      <div className="mx-auto flex min-h-[650px] max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl">

        {/* Left Side - Login Form */}
        <div className="w-full px-6 py-10 sm:px-10 lg:w-1/2">
          <div className="mx-auto flex h-full max-w-md flex-col justify-center">

            {/* Header */}
            <div className="mb-8 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100">
                <LogIn size={28} className="text-green-600" />
              </div>

              <h1 className="text-3xl font-extrabold text-gray-900">
                Welcome Back
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                Login to your FreshCart account and continue shopping
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit(SubmitForm)} noValidate>
              <div className="flex flex-col gap-5">

                {/* Email */}
                <Controller
                  name="email"
                  control={control}
                  rules={{
                    required: "Email is required",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Enter a valid email address",
                    },
                  }}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel
                        htmlFor={field.name}
                        className="mb-1 text-sm font-semibold text-gray-700"
                      >
                        Email
                      </FieldLabel>

                      <div className="relative">
                        <Mail
                          size={19}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <Input
                          {...field}
                          id={field.name}
                          type="email"
                          placeholder="Enter your email"
                          autoComplete="email"
                          aria-invalid={fieldState.invalid}
                          className={`h-12 rounded-xl border bg-gray-50 pl-11 pr-12 text-sm shadow-sm transition-all focus:bg-white focus:ring-2 ${
                            fieldState.invalid
                              ? "border-red-500 focus:border-red-500 focus:ring-red-100"
                              : fieldState.isTouched && field.value
                                ? "border-green-500 bg-green-50 focus:border-green-500 focus:ring-green-100"
                                : "border-gray-200 focus:border-green-500 focus:ring-green-100"
                          }`}
                        />

                        {!fieldState.invalid &&
                          fieldState.isTouched &&
                          field.value && (
                            <CheckCircle2
                              size={20}
                              className="absolute right-4 top-1/2 -translate-y-1/2 text-green-600"
                            />
                          )}
                      </div>

                      {fieldState.invalid && (
                        <FieldError
                          errors={[fieldState.error]}
                          className="mt-1 text-xs"
                        />
                      )}
                    </Field>
                  )}
                />

                {/* Password */}
                <Controller
                  name="password"
                  control={control}
                  rules={{
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Password must be at least 6 characters",
                    },
                  }}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel
                        htmlFor={field.name}
                        className="mb-1 text-sm font-semibold text-gray-700"
                      >
                        Password
                      </FieldLabel>

                      <div className="relative">
                        <Lock
                          size={19}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <Input
                          {...field}
                          id={field.name}
                          type={showPassword ? "text" : "password"}
                          placeholder="Enter your password"
                          autoComplete="current-password"
                          aria-invalid={fieldState.invalid}
                          className={`h-12 rounded-xl border bg-gray-50 pl-11 pr-20 text-sm shadow-sm transition-all focus:bg-white focus:ring-2 ${
                            fieldState.invalid
                              ? "border-red-500 focus:border-red-500 focus:ring-red-100"
                              : fieldState.isTouched && field.value
                                ? "border-green-500 bg-green-50 focus:border-green-500 focus:ring-green-100"
                                : "border-gray-200 focus:border-green-500 focus:ring-green-100"
                          }`}
                        />

                        {!fieldState.invalid &&
                          fieldState.isTouched &&
                          field.value && (
                            <CheckCircle2
                              size={20}
                              className="absolute right-12 top-1/2 -translate-y-1/2 text-green-600"
                            />
                          )}

                        <button
                          type="button"
                          onClick={() =>
                            setShowPassword((prev) => !prev)
                          }
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-green-600"
                          aria-label={
                            showPassword
                              ? "Hide password"
                              : "Show password"
                          }
                        >
                          {showPassword ? (
                            <EyeOff size={19} />
                          ) : (
                            <Eye size={19} />
                          )}
                        </button>
                      </div>

                      {fieldState.invalid && (
                        <FieldError
                          errors={[fieldState.error]}
                          className="mt-1 text-xs"
                        />
                      )}
                    </Field>
                  )}
                />

                {/* Error Message */}
                {errorMessage && (
                  <p
                    role="alert"
                    className="rounded-xl bg-red-50 p-3 text-sm text-red-600"
                  >
                    {errorMessage}
                  </p>
                )}

                {/* Remember Me */}
                <div className="flex items-center justify-between text-sm">
                  <label className="flex cursor-pointer items-center gap-2 text-gray-600">
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-gray-300 accent-green-600 focus:ring-green-500"
                    />
                    Remember me
                  </label>
                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="mt-1 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-green-600 font-bold text-white shadow-md transition-all duration-300 hover:bg-green-700 hover:shadow-lg active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <LogIn size={19} />
                  {isLoading ? "LOGGING IN..." : "LOGIN"}
                </button>

                {/* Divider */}
                <div className="relative my-1 flex items-center">
                  <div className="h-px flex-1 bg-gray-200" />
                  <span className="px-4 text-xs text-gray-400">
                    OR
                  </span>
                  <div className="h-px flex-1 bg-gray-200" />
                </div>

                {/* Register Link */}
                <p className="text-center text-sm text-gray-500">
                  Don't have an account?{" "}
                  <Link
                    href="/Register"
                    className="font-bold text-green-600 transition hover:text-green-700"
                  >
                    Create Account
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>

        {/* Right Side - FreshCart Branding */}
        <div className="hidden w-1/2 bg-green-600 lg:flex">
          <div className="flex h-full w-full flex-col items-center justify-center px-12 text-center text-white">
            <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-white/20 backdrop-blur-sm">
              <ShoppingCart size={48} />
            </div>

            <h2 className="text-4xl font-extrabold">
              Welcome Back!
            </h2>

            <p className="mt-4 max-w-md text-green-50">
              Login to your FreshCart account and enjoy a simple,
              fast and comfortable shopping experience.
            </p>

            <div className="mt-8 flex flex-col gap-3 text-sm text-green-50">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20">
                  ✓
                </span>
                Easy and fast shopping
              </div>

              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20">
                  ✓
                </span>
                Discover new products
              </div>

              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20">
                  ✓
                </span>
                Manage your orders easily
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}