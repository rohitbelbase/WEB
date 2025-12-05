// lib/verification.ts

import { prisma } from './prisma';
// ^ change this path if in your project it's '@/lib/prisma' or similar

export type VerificationStatus = 'PENDING' | 'APPROVED' | 'REJECTED';
export type VerificationMethod = 'PHONE' | 'DOCUMENT' | string;

interface CreateVerificationRequestParams {
  userId: number;
  method: VerificationMethod;
  note?: string | null;
  phoneNumber?: string | null;
  documentUrl?: string | null;
}

/**
 * Create a new verification request and mark the user as PENDING.
 */
export async function createVerificationRequest(
  params: CreateVerificationRequestParams,
) {
  const { userId, method, note, phoneNumber, documentUrl } = params;

  return prisma.$transaction(async (tx) => {
    const request = await tx.verificationRequest.create({
      data: {
        userId,
        method,
        note: note ?? null,
        phoneNumber: phoneNumber ?? null,
        documentUrl: documentUrl ?? null,
      },
    });

    await tx.user.update({
      where: { id: userId },
      data: { verificationStatus: 'PENDING' },
    });

    return request;
  });
}

/**
 * Get all pending verification requests (for admin UI).
 */
export async function getPendingVerificationRequests() {
  return prisma.verificationRequest.findMany({
    where: {
      user: {
        verificationStatus: 'PENDING',
      },
    },
    include: {
      user: true,
    },
    orderBy: {
      createdAt: 'asc',
    },
  });
}

/**
 * Approve or reject a verification request and update the user.
 */
export async function reviewVerificationRequest(params: {
  requestId: number;
  status: Exclude<VerificationStatus, 'PENDING'>; // APPROVED or REJECTED
}) {
  const { requestId, status } = params;

  return prisma.$transaction(async (tx) => {
    const request = await tx.verificationRequest.update({
      where: { id: requestId },
      data: { status },
      include: { user: true },
    });

    await tx.user.update({
      where: { id: request.userId },
      data: { verificationStatus: status },
    });

    return request;
  });
}
