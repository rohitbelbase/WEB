import { NextResponse } from 'next/server';
import { approveVerificationRequest } from '../../../../lib/verification';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const id = Number(body.id);

    if (!id || Number.isNaN(id)) {
      return NextResponse.json({ error: 'Missing id' }, { status: 400 });
    }

    const updated = await approveVerificationRequest(id);
    return NextResponse.json({ item: updated });
  } catch (error) {
    console.error('Approve error', error);
    return NextResponse.json({ error: 'Failed to approve' }, { status: 500 });
  }
}
