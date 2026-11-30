"use client";
import { useRouter } from "next/navigation";
import { userRegister } from "@/src/API/actions/auth.action";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  registerSchema,
  RegisterFormData,
} from "@/src/Schema/RegesterSchema";
import Link from "next/link";
import { Controller, useForm } from "react-hook-form";

import { Input } from "@/components/ui/input";

import {
  Field,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";

import {
  User,
  Mail,
  Phone,
  Lock,
  UserPlus,
  CheckCircle2,
} from "lucide-react";

type SignupFormValues = {
  name: string;
  email: string;
  phone: string;
  password: string;
  rePassword: string;
};

export default function Signup() {
  const router = useRouter();
  const {
    control,
    handleSubmit,
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),

    // التحقق أثناء الكتابة
    mode: "onChange",

    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      rePassword: "",
    },
  });


  async function SubmitForm(data: SignupFormValues) {
    try {
      const response = await userRegister(data);

      console.log("register", response);

      // الانتقال إلى Home بعد نجاح التسجيل
      if (response?.message == "User created successfully") {
        router.replace("/");
        router.refresh();
      } 
    } catch (error) {
      console.log("Register error:", error);
    }
  }
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10 text-gray-900">

      <div className="mx-auto flex min-h-[700px] max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl">

        {/* ================= LEFT - FORM ================= */}

        <div className="w-full px-6 py-10 sm:px-10 lg:w-1/2">

          <div className="mx-auto max-w-md">

            {/* ================= HEADER ================= */}

            <div className="mb-8 text-center">

              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100">

                <UserPlus
                  size={28}
                  className="text-green-600"
                />

              </div>

              <h1 className="text-3xl font-extrabold text-gray-900">
                Create Account
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                Create your account and start shopping with FreshCart
              </p>

            </div>

            {/* ================= FORM ================= */}

            <form onSubmit={handleSubmit(SubmitForm)}>

              <div className="flex flex-col gap-5">

                {/* ================= NAME ================= */}

                <Controller
                  name="name"
                  control={control}
                  render={({ field, fieldState }) => (

                    <Field data-invalid={fieldState.invalid}>

                      <FieldLabel
                        htmlFor={field.name}
                        className="mb-1 text-sm font-semibold text-gray-700"
                      >
                        Name
                      </FieldLabel>

                      <div className="relative">

                        <User
                          size={19}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <Input
                          {...field}
                          id={field.name}
                          aria-invalid={fieldState.invalid}
                          placeholder="Enter your name"
                          autoComplete="name"
                          className={`h-12 rounded-xl border bg-gray-50 pl-11 pr-12 text-sm shadow-sm transition-all
                            placeholder:text-gray-400
                            focus:bg-white
                            focus:ring-2

                            ${fieldState.invalid
                              ? "border-red-500 focus:border-red-500 focus:ring-red-100"

                              : fieldState.isTouched && field.value
                                ? "border-green-500 bg-green-50 focus:border-green-500 focus:ring-green-100"

                                : "border-gray-200 focus:border-green-500 focus:ring-green-100"
                            }
                          `}
                        />

                        {/* Green Check */}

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

                {/* ================= EMAIL ================= */}

                <Controller
                  name="email"
                  control={control}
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
                          aria-invalid={fieldState.invalid}
                          placeholder="Enter your email"
                          autoComplete="email"
                          className={`h-12 rounded-xl border bg-gray-50 pl-11 pr-12 text-sm shadow-sm transition-all
                            placeholder:text-gray-400
                            focus:bg-white
                            focus:ring-2

                            ${fieldState.invalid
                              ? "border-red-500 focus:border-red-500 focus:ring-red-100"

                              : fieldState.isTouched && field.value
                                ? "border-green-500 bg-green-50 focus:border-green-500 focus:ring-green-100"

                                : "border-gray-200 focus:border-green-500 focus:ring-green-100"
                            }
                          `}
                        />

                        {/* Green Check */}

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

                {/* ================= PHONE ================= */}

                <Controller
                  name="phone"
                  control={control}
                  render={({ field, fieldState }) => (

                    <Field data-invalid={fieldState.invalid}>

                      <FieldLabel
                        htmlFor={field.name}
                        className="mb-1 text-sm font-semibold text-gray-700"
                      >
                        Phone
                      </FieldLabel>

                      <div className="relative">

                        <Phone
                          size={19}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <Input
                          {...field}
                          id={field.name}
                          type="tel"
                          aria-invalid={fieldState.invalid}
                          placeholder="Enter your phone number"
                          autoComplete="tel"
                          className={`h-12 rounded-xl border bg-gray-50 pl-11 pr-12 text-sm shadow-sm transition-all
                            placeholder:text-gray-400
                            focus:bg-white
                            focus:ring-2

                            ${fieldState.invalid
                              ? "border-red-500 focus:border-red-500 focus:ring-red-100"

                              : fieldState.isTouched && field.value
                                ? "border-green-500 bg-green-50 focus:border-green-500 focus:ring-green-100"

                                : "border-gray-200 focus:border-green-500 focus:ring-green-100"
                            }
                          `}
                        />

                        {/* Green Check */}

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

                {/* ================= PASSWORD ================= */}

                <Controller
                  name="password"
                  control={control}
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
                          type="password"
                          aria-invalid={fieldState.invalid}
                          placeholder="Enter your password"
                          autoComplete="new-password"
                          className={`h-12 rounded-xl border bg-gray-50 pl-11 pr-12 text-sm shadow-sm transition-all
                            placeholder:text-gray-400
                            focus:bg-white
                            focus:ring-2

                            ${fieldState.invalid
                              ? "border-red-500 focus:border-red-500 focus:ring-red-100"

                              : fieldState.isTouched && field.value
                                ? "border-green-500 bg-green-50 focus:border-green-500 focus:ring-green-100"

                                : "border-gray-200 focus:border-green-500 focus:ring-green-100"
                            }
                          `}
                        />

                        {/* Green Check */}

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

                {/* ================= RE-PASSWORD ================= */}

                <Controller
                  name="rePassword"
                  control={control}
                  render={({ field, fieldState }) => (

                    <Field data-invalid={fieldState.invalid}>

                      <FieldLabel
                        htmlFor={field.name}
                        className="mb-1 text-sm font-semibold text-gray-700"
                      >
                        Re-Password
                      </FieldLabel>

                      <div className="relative">

                        <Lock
                          size={19}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <Input
                          {...field}
                          id={field.name}
                          type="password"
                          aria-invalid={fieldState.invalid}
                          placeholder="Enter your password again"
                          autoComplete="new-password"
                          className={`h-12 rounded-xl border bg-gray-50 pl-11 pr-12 text-sm shadow-sm transition-all
                            placeholder:text-gray-400
                            focus:bg-white
                            focus:ring-2

                            ${fieldState.invalid
                              ? "border-red-500 focus:border-red-500 focus:ring-red-100"

                              : fieldState.isTouched && field.value
                                ? "border-green-500 bg-green-50 focus:border-green-500 focus:ring-green-100"

                                : "border-gray-200 focus:border-green-500 focus:ring-green-100"
                            }
                          `}
                        />

                        {/* Green Check */}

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

                {/* ================= SUBMIT ================= */}

                <button
                  type="submit"
                  className="mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-green-600 font-bold text-white shadow-md transition-all duration-300 hover:bg-green-700 hover:shadow-lg active:scale-[0.98]"
                >

                  <UserPlus size={19} />

                  SIGN UP

                </button>

                {/* ================= LOGIN ================= */}

                <p className="text-center text-sm text-gray-500">

                  Already have an account?{" "}

                  <Link
                    href="/Login"
                    className="font-bold text-green-600 transition hover:text-green-700"
                  >
                    Login
                  </Link>

                </p>

              </div>

            </form>

          </div>

        </div>

        {/* ================= RIGHT SIDE ================= */}

        <div className="hidden w-1/2 bg-green-600 lg:flex">

          <div className="flex h-full w-full flex-col items-center justify-center px-12 text-center text-white">

            <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-white/20 backdrop-blur-sm">

              <UserPlus size={48} />

            </div>

            <h2 className="text-4xl font-extrabold">
              Welcome to FreshCart
            </h2>

            <p className="mt-4 max-w-md text-green-50">
              Create your account and enjoy a simple and comfortable
              shopping experience.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}