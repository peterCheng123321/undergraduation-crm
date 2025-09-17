import { NextResponse } from "next/server";
import { getStudentData, setStudentData } from "@/lib/local-db";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const data = await getStudentData(params.id);
  return NextResponse.json({ communications: data.communications });
}

export async function POST(req: Request, { params }: { params: { id: string } }) {
  const body = await req.json();
  const { type, direction, subject, content, status } = body || {};
  if (!type || !subject) {
    return NextResponse.json({ error: "type and subject required" }, { status: 400 });
  }
  const data = await getStudentData(params.id);
  const comm = {
    id: Date.now(),
    type,
    direction: direction || "outbound",
    subject,
    content: content || "",
    time: new Date().toLocaleString(),
    status: status || (type === "email" ? "sent" : type === "call" ? "completed" : "scheduled"),
  };
  data.communications = [comm, ...data.communications];
  await setStudentData(params.id, data);
  return NextResponse.json({ communication: comm });
}
