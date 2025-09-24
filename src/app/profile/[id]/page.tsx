// app/profile/[id]/page.tsx
import { connectDB } from "@/app/config/mongo";
import User from "@/app/models/User";
import Image from "next/image";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Props {
  params: { id: string };
}

export default async function ProfilePage({ params }: Props) {
  await connectDB();

  const user = await User.findById(params.id).lean();
  console.log("Fetched user:", user);

  if (!user) {
    return <div className="min-h-screen flex justify-center items-center text-gray-200">User not found</div>;
  }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 p-6 flex justify-center">
      <div className="w-full max-w-3xl space-y-6">
        {/* Profile Header */}
        <Card className="bg-gray-900 border-gray-800">
          <CardContent className="flex items-center gap-6 p-6">
            {/* <Image
              src={user.profile?.avatarUrl || "/default-avatar.png"}
              alt={user.name}
              width={100}
              height={100}
              className="rounded-full border border-gray-700"
            /> */}
            <div className="rounded-full border border-gray-700 w-24 h-24 text-4xl flex items-center justify-center">{user?.name[0]}</div>
            <div>
              <h2 className="text-2xl font-bold">{user.name}</h2>
              <p className="text-gray-400">{user.profile?.role || user.role}</p>
              <p className="text-gray-500 text-sm">{user.profile?.location}</p>
            </div>
          </CardContent>
        </Card>

        {/* Skills Section */}
        {user.profile?.skills?.length > 0 && (
          <Card className="bg-gray-900 border-gray-800">
            <CardHeader>
              <CardTitle className="text-lg">Skills</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {user.profile.skills.map((skill: string) => (
                <Badge
                  key={skill}
                  className="bg-gray-800 rounded-2xl p-2 px-4 text-gray-200 hover:bg-gray-700"
                >
                  {skill}
                </Badge>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Experience Section */}
        {user.profile?.experience?.length > 0 && (
          <Card className="bg-gray-900 border-gray-800">
            <CardHeader>
              <CardTitle className="text-lg">Experience</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {user.profile.experience.map((exp: any, idx: number) => (
                <div key={idx} className="bg-gray-800 p-4 rounded-xl shadow-sm">
                  <h3 className="font-semibold">{exp.company}</h3>
                  <p className="text-sm text-gray-400">{exp.position} ({exp.duration})</p>
                  {exp.description && <p className="text-gray-300 mt-1">{exp.description}</p>}
                </div>
              ))}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
