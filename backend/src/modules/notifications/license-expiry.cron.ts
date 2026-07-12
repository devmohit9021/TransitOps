import cron from 'node-cron';
import prisma from '../../config/database';
import { sendEmail, licenseExpiryTemplate } from './email.service';
import { logger } from '../../config/logger';

/**
 * Runs every day at 8:00 AM.
 * Checks for drivers with licenses expiring within 30 days.
 * Sends email alerts to all Safety Officers.
 */
export const scheduleLicenseExpiryCheck = (): void => {
  cron.schedule('0 8 * * *', async () => {
    logger.info('[Cron] Running license expiry check...');

    try {
      const thirtyDays = new Date();
      thirtyDays.setDate(thirtyDays.getDate() + 30);

      const expiringDrivers = await prisma.driver.findMany({
        where: {
          deletedAt: null,
          licenseExpiry: { lte: thirtyDays },
          status: { not: 'SUSPENDED' },
        },
        orderBy: { licenseExpiry: 'asc' },
      });

      if (expiringDrivers.length === 0) {
        logger.info('[Cron] No expiring licenses found.');
        return;
      }

      // Get all Safety Officers to notify
      const safetyOfficers = await prisma.user.findMany({
        where: { role: 'SAFETY_OFFICER', status: 'ACTIVE', deletedAt: null },
        select: { email: true, name: true },
      });

      if (safetyOfficers.length === 0) {
        logger.warn('[Cron] No Safety Officers found to notify.');
        return;
      }

      logger.info(`[Cron] Found ${expiringDrivers.length} driver(s) with expiring licenses.`);

      for (const driver of expiringDrivers) {
        const now = new Date();
        const daysLeft = Math.ceil((driver.licenseExpiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

        for (const officer of safetyOfficers) {
          const subject = daysLeft <= 0
            ? `🚨 URGENT: Driver License EXPIRED — ${driver.name}`
            : `⚠️ Driver License Expiring Soon — ${driver.name} (${daysLeft} days left)`;

          const html = licenseExpiryTemplate(driver.name, driver.licenseNo, driver.licenseExpiry, daysLeft);
          await sendEmail(officer.email!, subject, html);
        }
      }

      logger.info('[Cron] License expiry alerts sent successfully.');
    } catch (err) {
      logger.error('[Cron] License expiry check failed:', err);
    }
  });

  logger.info('[Cron] License expiry check scheduled for 8:00 AM daily.');
};
