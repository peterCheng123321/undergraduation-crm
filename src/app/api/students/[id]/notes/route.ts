import { NextResponse } from "next/server";
import { getStudentData, setStudentData } from "@/lib/local-db";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const data = await getStudentData(params.id);
  return NextResponse.json({ notes: data.notes });
}

export async function POST(req: Request, { params }: { params: { id: string } }) {
  const { content, author } = await req.json();
  if (!content) return NextResponse.json({ error: "content required" }, { status: 400 });
  const data = await getStudentData(params.id);
  const note = {
    id: Date.now(),
    content,
    author: author || "Current User",
    time: new Date().toLocaleString(),
  };
  data.notes = [note, ...data.notes];
  await setStudentData(params.id, data);
  return NextResponse.json({ note });
}
