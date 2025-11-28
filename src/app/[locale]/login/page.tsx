"use server"

import { AuthCard } from "@/components/auth/AuthCard";
import { signIn } from "../../../../auth";
import { AuthError } from "next-auth";
import { redirect } from "next/navigation";
import Image from "next/image";


interface LoginPageProps {
    params: Promise<{ locale: string }>;
    searchParams: Promise<{
        error?: string
        callbackUrl?: string
    }>
}

export default async function AuthPage({ params, searchParams }: LoginPageProps) {
    const { locale } = await params;
    const { error, callbackUrl } = await searchParams;

    async function onSignIn(formData: FormData) {
        'use server'

        const email = formData.get("email") as string
        const password = formData.get("password") as string

        if (!email || !password) {
            return redirect(`/${locale}/login?error=MissingCredentials`)
        }

        try {
            await signIn("credentials", {
                email,
                password,
                redirectTo: callbackUrl || `/${locale}/dashboard`,
            })
        } catch (error) {
            if (error instanceof AuthError) {
                return redirect(`/${locale}/login?error=${error.type}`)
            }
            throw error
        }
    }

    return (
        <div className="min-h-screen flex flex-col">
            <div className="flex-1 flex flex-col lg:flex-row">
                {/* Login Section - 3/4 on desktop, full width on mobile */}
                <div className="relative w-full lg:w-[35%] min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-hidden">
                    {/* Background with company logo */}
                    <div className="absolute inset-0 z-0">
                        {/* <div
                            className="absolute inset-0"
                            style={{
                                backgroundImage: "url('/bg.jpeg')",
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                                backgroundRepeat: "no-repeat",
                            }}
                        /> */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-10">
                            <Image
                                src="/images/Logos_material/HB-LOGOS-BLANCO-2.svg"
                                alt="Harmoni Builders Logo"
                                width={600}
                                height={600}
                                className="object-contain"
                            />
                        </div>
                    </div>

                    {/* Auth Card */}
                    <div className="relative z-10">
                        <AuthCard
                            action={onSignIn}
                            error={error}
                            locale={locale}
                        />
                    </div>
                </div>

                <div className="hidden lg:flex lg:w-[65%] bg-gradient-to-b from-[#5A3E28] to-[#24160E] relative overflow-hidden">
                    <div className="absolute inset-0 flex flex-col">
                        {/* Image 1 */}
                        <div className="flex-1 relative overflow-hidden group">
                            <Image
                                src="/images/closet1.jpg"
                                alt="Luxury Dressing Room"
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        </div>

                        {/* Image 2 */}
                        <div className="flex-1 relative overflow-hidden group">
                            <Image
                                src="/images/1eba680f-fe26-4268-ba29-0fa3e1c91d96.JPG"
                                alt="Modern Kitchen"
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        </div>

                        {/* Image 3 */}
                        <div className="flex-1 relative overflow-hidden group">
                            <Image
                                src="/images/kitchen_material/Header01.png"
                                alt="Architectural Detail"
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}