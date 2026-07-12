import prisma from '../config/database';
import { AuditAction } from '@prisma/client';

interface AuditOptions {
  userId: string;
  action: AuditAction;
  entity: string;
  entityId?: string;
  changes?: object;
  ipAddress?: string;
}

export const createAuditLog = async (opts: AuditOptions): Promise<void> => {
  try {
    await prisma.auditLog.create({
      data: {
        userId: opts.userId,
        action: opts.action,
        entity: opts.entity,
        entityId: opts.entityId,
        changes: opts.changes,
        ipAddress: opts.ipAddress,
      },
    });
  } catch {
    // Silently fail — audit logging should not break business operations
  }
};
