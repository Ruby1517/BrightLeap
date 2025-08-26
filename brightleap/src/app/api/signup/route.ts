import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/app/lib/prisma";

export async function POST(req: Request) {
  try {
    const { username, email, password, role, dob, parentEmail } = await req.json();

    if (!username || (role !== 'CHILD' && (!email || !password))) {
      return NextResponse.json({ error: "Required fields missing" }, { status: 400 });
    }

    let user;

    if (role === 'CHILD') {
      // Calculate age from DOB
      const birthDate = new Date(dob);
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      const m = today.getMonth() - birthDate.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) age--;

      // Find parent if parentEmail provided
      const parent = parentEmail
        ? await prisma.user.findUnique({ where: { email: parentEmail, role: 'PARENT' } })
        : null;

      if (!parent) return NextResponse.json({ error: "Parent not found" }, { status: 400 });

      // check if user exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json({ error: "User already exists" }, { status: 400 });
    }

      // Create CHILD user
      user = await prisma.user.create({
        data: {
          email: email || `${username.replace(/\s+/g, '')}@dummy.com`,
          name: username,
          role: 'CHILD',
          passwordHash: password ? await bcrypt.hash(password, 10) : '',
        },
      });

      // Create ChildProfile
      await prisma.childProfile.create({
        data: {
          userId: user.id,
          parentId: parent.id,
          displayName: username,
          age,
          grade: 1,
          learningStyle: "MIXED",
          parentEmail: parentEmail,
          strengths: [],
        },
      });

    } else {
      // Parent or Teacher
      const existingUser = await prisma.user.findUnique({ where: { email } });
      if (existingUser) return NextResponse.json({ error: "User already exists" }, { status: 400 });

      const hashedPassword = await bcrypt.hash(password, 10);

      user = await prisma.user.create({
        data: {
          email,
          name: username,
          role,
          passwordHash: hashedPassword,
        },
      });
    }

    return NextResponse.json({
      message: "User created successfully",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

  } catch (err) {
    console.error("Signup error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
