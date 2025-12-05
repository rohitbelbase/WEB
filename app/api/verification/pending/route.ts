import { NextResponse } from 'next/server';
import { getPendingVerificationRequests } from '../../../../lib/verification';

export async function GET() {
  const pending = await getPendingVerificationRequests();
  return NextResponse.json({ items: pending });
}
