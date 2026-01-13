import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { to_number, status, duration, user_id } = body;

    // If we have a service role key, use it (for server-side operations)
    // Otherwise, use anon key and let RLS handle authorization
    const supabaseClient = supabaseServiceKey
      ? createClient(supabaseUrl, supabaseServiceKey, {
          auth: { autoRefreshToken: false, persistSession: false },
        })
      : createClient(supabaseUrl, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "");

    const { error } = await supabaseClient.from("calls").insert({
      user_id: user_id || null,
      to_number,
      status,
      duration: duration || 0,
    });

    if (error) {
      console.error("Call logging error:", error);
      return NextResponse.json({ error: "Failed to log call" }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("Call logging exception:", e);
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
}

