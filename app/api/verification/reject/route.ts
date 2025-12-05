import { NextResponse } from 'next/server';
import { rejectVerificationRequest } from '../../../../lib/verification';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const id = Number(body.id);
    const note = body.note as string | undefined;

    if (!id || Number.isNaN(id)) {
      return NextResponse.json({ error: 'Missing id' }, { status: 400 });
    }

    const updated = await rejectVerificationRequest(id, note);
    return NextResponse.json({ item: updated });
  } catch (error) {
    console.error('Reject error', error);
    return NextResponse.json({ error: 'Failed to reject' }, { status: 500 });
  }
}
