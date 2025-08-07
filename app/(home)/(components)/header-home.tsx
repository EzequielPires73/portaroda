'use client'

import { NavigationMenuHome } from "./navigation-menu";
import { Button } from "@/components/ui/button";
import { Heart, User } from "lucide-react";
import Link from "next/link";
import { SignedIn, SignedOut, SignInButton, SignUpButton, useAuth, UserButton, useUser } from "@clerk/nextjs";
import { useEffect } from "react";

export function HeaderHome() {
    const {user} = useUser();
    const { getToken } = useAuth();

    async function init() {
        const token = await getToken();
        console.log(token)
    }

    useEffect(() => {
        init();
    }, [user])

    return (
        <div className="h-[72px] mb-6">
            <header className="border-b bg-white fixed top-0 left-0 w-full h-[72px] z-50">
                <div className="w-full px-8 h-[72px] flex justify-between items-center">
                    <Link href={'/'}>
                        <div className="flex items-center space-x-2 mb-4 md:mb-0">
                            <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
                                <Heart className="w-5 h-5 text-white fill-current" />
                            </div>
                            <span className="text-xl font-bold">KeyLove</span>
                        </div>
                    </Link>
                    <NavigationMenuHome />
                    <div className="flex gap-2">
                        <SignedOut>
                            <SignInButton mode="modal">
                                <Button variant={'ghost'}>Entrar</Button>
                            </SignInButton>
                            <SignUpButton mode="modal">
                                <Button>Cadastre-se</Button>
                            </SignUpButton>
                        </SignedOut>
                        <SignedIn>
                            {user?.fullName}
                            <UserButton />
                        </SignedIn>
                    </div>
                </div>
            </header>
        </div>
    )
}