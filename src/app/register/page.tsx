'use client';

import React from 'react';
import Link from 'next/link'; // ✅ Import Next.js Link
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import axios from 'axios';

import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { useToast } from '@/components/ui/use-toast';


const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type RegisterValues = z.infer<typeof registerSchema>;

const RegisterForm = () => {
    const router = useRouter();
    const { toast } = useToast();
  const form = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', password: '' },
  });

  const onSubmit = async (values: RegisterValues) => {
    try {
      const res = await axios.post('/api/register', values);
      const userId = res.data.userId; // Make sure your login API returns userId
    toast({
      title: "Login Successful",
      description: res.data.message || "You are logged in",
      variant: "success",
    });

    form.reset();

    // Redirect to profile page
    if (userId) {
      router.push(`/profile/edit`);
    }
    } catch (err: any) {
        console.log(err,'error in register')
      toast({
      title: "Login Failed",
      description: err.response?.data?.error || "Server error",
      variant: "destructive",
    });
    }
  };

  return (
    <Form {...form}>
      <div className="min-h-screen flex flex-col justify-center">
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="max-w-md min-w-sm mx-auto mt-10 space-y-6 p-6 border rounded-2xl shadow-lg"
        >
          <h2 className="text-2xl font-bold text-center mb-4">Register</h2>

          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input placeholder="Your Name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input placeholder="your@email.com" {...field} />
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
                  <Input type="password" placeholder="Enter password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" className="w-full rounded-2xl">
            Register
          </Button>

          {/* ✅ Link to login page */}
          <p className="text-center text-sm mt-4">
            Already have an account?{' '}
            <Link href="/login" className="text-blue-600 hover:underline">
              Login
            </Link>
          </p>
        </form>
      </div>
    </Form>
  );
};

export default RegisterForm;
