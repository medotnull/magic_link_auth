import crypto from 'crypto';
import { prisma } from '../lib/prisma';
import { Request, Response } from 'express';
import { createMagicLinkToken } from '../services/magicLink.service';
import { sendMagicLinkEmail } from '../services/email.service';

const MAGIC_LINK_BASE_URL = process.env.MAGIC_LINK_BASE_URL!;




export async function requestMagicLink(req: Request, res: Response) {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({ error: 'Email is required' });
    }

    const { rawToken, expiresAt }  = await createMagicLinkToken(email);

    const link = `${MAGIC_LINK_BASE_URL}?token=${rawToken}`;

    await sendMagicLinkEmail(email, link);

    return res.status(200).json({ message: 'Magic link sent', expiresAt });
}




export async function verifyMagicLink(req:  Request, res: Response) {
    const { token } = req.body;

    if (!token) {
        return res.status(400).json({ error: 'Token is required' });
    }


    const tokenHash = crypto.createHash('sha256').update(token).digest('hex');

    const record = await prisma.magicLinkToken.findUnique({
        where: { tokenHash },
        include: { user: true },
    })

    if ( record.consumedAt || record.expiresAt < new Date()) {
        return res.status(400).json({ error: 'Invalid or expired token' });
    }

    if (!record) {
    return res.status(400).json({ message: 'Invalid or used token' });
    }

    if (record.consumedAt || record.expiresAt < new Date()) {
        return res.status(400).json({ message: 'Token expired or already used' });
    }

    // mark consumed
    await prisma.magicLinkToken.update({
        where: { tokenHash },
        data: { consumedAt: new Date() },
    });

     return res.status(200).json({ 
    message: 'Login success', 
    user: { id: record.user.id, email: record.user.email },
    // token: jwt
  });
}