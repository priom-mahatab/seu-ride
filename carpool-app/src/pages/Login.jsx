import { Link, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Car } from "lucide-react";

const Login = () => {

    const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:5000";

    // const navigate = useNavigate();
    // const [form, setForm] = useState({ email: "", password: "" });
    // const [err, setErr] = useState("");

    // const onChange = (e) => {
    //     setForm((f) => ({...f, [e.target.name]: e.target.value }))
    // }

    // const handleSubmit = async (e) => {
    //     e.preventDefault();
    //     setErr("");

    //     if (!form.email.toLowerCase().endsWith("@stedwards.edu")) {
    //         setErr("Use your St. Edward's email.")
    //         return;
    //     }

    //     try {
    //         // will call backend: POST /api/auth/login
    //         // const res = await fetch("/api/auth/login", ....)
    //         navigate("/");
    //     } catch (e) {
    //         setErr("Invalid credentials. Try again.");
    //     }
    // };


    return (
        <>
            <Header />
            <main className="min-h-screen flex items-center justify-center px-4 pt-24">
                <div className="w-full max-w-md rounded-lg border border-border bg-card shadow-sm">
                    <div className="flex flex-col items-center justify-center px-6 pt-6 pb-4">
                        <Car size={30}/>
                        <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
                        <p className="text-sm text-muted-foreground mt-1">Login with your St. Edward's email</p>
                    </div>
                    <div className="px-6 pb-6 space-y-3">
                        <Button className="w-full" asChild>
                            <a href={`${API_URL}/auth/google`}>Continue with Google</a>
                        </Button>
                    </div>     
                </div>
            </main>
        </>
    )
}

export default Login;