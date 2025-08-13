import { useState } from "react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import { Car } from "lucide-react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";


const Signup = () => {

    const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:5000";

    return (
        <>
            <Header />
            <main className="min-h-screen flex items-center justify-center px-4 pt-24">
                <div className="w-full max-w-md rounded-lg border border-border bg-card shadow-sm">
                    <div className="flex flex-col items-center justify-center px-6 pt-6 pb-4">
                        <Car size={30}/>
                        <h1 className="text-2xl font-semibold tracking-tight">Join RideSEU</h1>
                        <p className="text-center text-sm text-muted-foreground mt-1">Create your account to start carpooling with St. Edward's Community</p>
                    </div>
                    
                    <div className="px-6 pb-6 space-y-3">
                        <Button className="w-full" asChild>
                            <a href={`${API_URL}/auth/google`}>Continue with Google</a>
                        </Button>

                        <p className="text-sm text-muted-foreground text-center pt-2">
                            Already have an account?{" "}
                            <Link to="/login" className="text-primary hover:underline">Log in</Link>
                        </p>
                        <p className="text-xs text-muted-foreground text-center">
                            We’ll only allow <span className="font-medium">@stedwards.edu</span> accounts.
                        </p>
                    </div>
                    
                </div>
            </main>
        </>
    )
    
}

export default Signup;