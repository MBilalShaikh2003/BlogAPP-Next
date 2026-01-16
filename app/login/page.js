'use client';
import LoginForm from '@/components/login';


export default function LoginPage() {
return (
<div className="min-h-screen flex items-center justify-center p-4">
<div className="w-full max-w-md bg-white rounded-lg shadow-md p-6">

<LoginForm />
</div>
</div>
);
}