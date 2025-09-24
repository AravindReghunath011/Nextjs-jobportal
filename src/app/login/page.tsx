'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import axios from 'axios';

import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useToast } from '@/components/ui/use-toast';


// Zod schema for login
const loginSchema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginValues = z.infer<typeof loginSchema>;

const LoginForm = () => {
    const router = useRouter();
    const { toast } = useToast();
  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (values: LoginValues) => {
    try {
      const res = await axios.post('/api/login', values);
      const userId = res.data.userId; // Make sure your login API returns userId
    toast({
      title: "Login Successful",
      description: res.data.message || "You are logged in",
      variant: "success",
    });

    form.reset();

    // Redirect to profile page
    if (userId) {
      router.push(`/profile/${userId}`);
    }
    } catch (err: any) {
      toast({
      title: "Login Failed",
      description: err.response?.data?.error || "Server error",
      variant: "destructive",
    });
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center ">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="max-w-md w-full mx-auto space-y-6 p-8 border rounded-2xl shadow-lg "
        >
          <h2 className="text-2xl font-bold text-center mb-4">Login</h2>

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input placeholder="your@email.com" {...field} className="!rounded-xl" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input type="password" placeholder="Enter password" {...field} className="!rounded-xl" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" className="w-full rounded-2xl">
            Login
          </Button>

          {/* Register Link */}
          <div className="text-center mt-2">
            <span className="text-gray-600">Don't have an account? </span>
            <Link href="/register" className="text-blue-500 hover:underline font-medium">
              Register
            </Link>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default LoginForm;
