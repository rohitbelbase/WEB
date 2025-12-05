import { NextRequest, NextResponse } from 'next/server';
import { createVerificationRequest } from '../../../../lib/verification';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const userId = Number(body.userId);
    const method = String(body.method || '').trim();
    const note = body.note ? String(body.note).trim() : null;
    const phoneNumber = body.phoneNumber ? String(body.phoneNumber).trim() : null;
    const documentUrl = body.documentUrl ? String(body.documentUrl).trim() : null;

    if (!userId || !method) {
      return NextResponse.json({ error: 'userId and method are required' }, { status: 400 });
    }

    const request = await createVerificationRequest({
      userId,
      method,
      note,
      phoneNumber,
      documentUrl,
    });

    return NextResponse.json({ success: true, request }, { status: 201 });
  } catch (err: any) {
    console.error('Error creating verification request:', err);
    return NextResponse.json(
      { error: err?.message || 'Failed to create verification request' },
      { status: 400 },
    );
  }
}
