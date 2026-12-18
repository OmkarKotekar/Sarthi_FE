'use client';

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export function LoginForm() {
    return (
        <div>
            <h2>Login</h2>
            <form>
                <Input type="text" placeholder="Username" />
                <Input type="password" placeholder="Password" />
                <Input type="email" placeholder="Email" />
                <Input type="tel" placeholder="Phone Number" />
                <Input type="date" placeholder="Date of Birth" />
                <Button onClick={() => {console.log("Login clicked")}}>Login</Button>
            </form>
        </div>
    );
}