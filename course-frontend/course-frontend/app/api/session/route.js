import { NextResponse } from "next/server";

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const token = body?.token;

  if (typeof token !== "string" || !token) {
    return NextResponse.json({ message: "token is required" }, { status: 400 });
  }

  const check = await fetch(`${process.env.API_URL}/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store"
  });
  if (!check.ok) {
    return NextResponse.json({ message: "Invalid token" }, { status: 401 });
  }

  let maxAge = 3600;
  try {
    const payload = JSON.parse(
      Buffer.from(token.split(".")[1], "base64url").toString()
    );
    if (payload.exp) {
      maxAge = Math.max(0, payload.exp - Math.floor(Date.now() / 1000));
    }
  } catch {}

  const response = NextResponse.json({ ok: true });
  response.cookies.set("token", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge
  });
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set("token", "", { httpOnly: true, path: "/", maxAge: 0 });
  return response;
}
