'use client';

import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";

const profileSchema = z.object({
  name: z.string().min(2, "Name is required"),
  role: z.string().min(2, "Role is required"),
  location: z.string().min(2, "Location is required"),
  skills: z.array(z.string().min(1)),
  experience: z.array(
    z.object({
      company: z.string().min(2),
      position: z.string().min(2),
      duration: z.string().min(2),
      description: z.string().optional(),
    })
  ),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export default function EditProfilePage() {
  const defaultValues: ProfileFormValues = {
    name: "John Doe",
    role: "Frontend Developer",
    location: "Bangalore, India",
    skills: ["React", "Next.js"],
    experience: [
      {
        company: "TechCorp",
        position: "Frontend Engineer",
        duration: "Jan 2022 - Present",
        description: "Built scalable React apps",
      },
    ],
  };

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues,
  });

  const { fields: skillFields, append: addSkill, remove: removeSkill } = useFieldArray({
    control: form.control,
    name: "skills",
  });

  const { fields: expFields, append: addExp, remove: removeExp } = useFieldArray({
    control: form.control,
    name: "experience",
  });

  const onSubmit = async (values: ProfileFormValues) => {
  try {
    console.log("Submitting profile:", JSON.stringify({...values}))
    const res = await fetch("/api/editprofile", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...values, // contains skills and experience arrays
      }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to update profile");

    alert("Profile updated successfully!");
    console.log("Updated profile:", data.user);
  } catch (err: any) {
    alert(err.message);
  }
};


  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 p-6 flex justify-center">
      <Card className="w-full max-w-3xl rounded-2xl shadow-lg p-6">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Edit Profile</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* Name */}
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Your name" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Role */}
              <FormField
                control={form.control}
                name="role"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Role</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Frontend Developer" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Location */}
              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Location</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Bangalore, India" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Skills */}
              <div>
                <label className="block font-semibold mb-2">Skills</label>
                {skillFields.map((field, idx) => (
                  <div key={field.id} className="flex gap-2 mb-2">
                    <Input {...form.register(`skills.${idx}` as const)} />
                    <Button type="button" variant="destructive" onClick={() => removeSkill(idx)}>
                      Remove
                    </Button>
                  </div>
                ))}
                <Button type="button" onClick={() => addSkill("")}>
                  Add Skill
                </Button>
              </div>

              {/* Experience */}
              <div>
                <label className="block font-semibold mb-2">Experience</label>
                {expFields.map((field, idx) => (
                  <div key={field.id} className="mb-4 p-4  rounded-xl space-y-2">
                    <Input {...form.register(`experience.${idx}.company` as const)} placeholder="Company" />
                    <Input {...form.register(`experience.${idx}.position` as const)} placeholder="Position" />
                    <Input {...form.register(`experience.${idx}.duration` as const)} placeholder="Duration" />
                    <Input {...form.register(`experience.${idx}.description` as const)} placeholder="Description (optional)" />
                    <Button type="button" variant="destructive" onClick={() => removeExp(idx)}>
                      Remove Experience
                    </Button>
                  </div>
                ))}
                <Button type="button" onClick={() => addExp({ company: "", position: "", duration: "", description: "" })}>
                  Add Experience
                </Button>
              </div>

              <Button type="submit" className="w-full mt-4 rounded-xl">
                Save Changes
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
