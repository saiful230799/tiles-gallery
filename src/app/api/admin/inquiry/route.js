import { MongoClient } from "mongodb";
import { NextResponse } from "next/server";

const client = new MongoClient(process.env.MONGODB_URI);

export async function GET() {
  try {
    const db = client.db("tiles-gallery");
    const inquiries = await db.collection("inquiries")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    return NextResponse.json(inquiries);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}