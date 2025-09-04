import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { users } from "@/lib/users";

export async function POST(req: Request) {
  const { name, email, password } = await req.json();

  // check if user already exists
  const existing = users.find((u) => u.email === email);
  if (existing) {
    return NextResponse.json({ error: "User already exists" }, { status: 400 });
  }

  // hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // create user
  const newUser = {
    id: String(users.length + 1),
    name,
    email,
    password: hashedPassword,
  };


  users.push(newUser);
  console.log("Current users:", users);

  return NextResponse.json({ message: "User registered successfully" });
}
