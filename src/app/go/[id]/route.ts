import { NextResponse } from "next/server";
import { links } from "@/data/profile";
import { incrementClick } from "@/lib/clicks";

export const dynamic = "force-dynamic";

export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const link = links.find((l) => l.id === params.id);
  if (!link) return new NextResponse("Not found", { status: 404 });
  await incrementClick(link.id);
  return NextResponse.redirect(link.url, 307);
}
