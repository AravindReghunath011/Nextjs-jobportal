import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/app/config/mongo";
import User from "@/app/models/User";
import { verifyJWT } from "@/app/utils/jwt"; // helper to decode JWT

export async function POST(req: NextRequest) {
  try {
    const token = req.cookies.get("auth_token")?.value;
    if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const userId = verifyJWT(token); // decode JWT to get userId
    if (!userId) return NextResponse.json({ error: "Invalid token" }, { status: 401 });

    const body = await req.json();
    await connectDB();

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { profile: body },
      { new: true }
    );

    return NextResponse.json({ message: "Profile updated", user: updatedUser });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
