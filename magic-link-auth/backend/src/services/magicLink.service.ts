//generating random token via crypto
//uska SHA-256 store karenge
//expiry time set karenge
//user ko create/find karenge
//db mei MagicLinkToken row create karenge
import crypto from "crypto";
import { prisma } from "../lib/prisma";

const TOKEN_BYTES = 32;
const TOKEN_TTL_MINUTES = 15;

export async function createMagicLinkToken(email: string) {
    const rawToken = crypto.randomBytes(TOKEN_BYTES).toString('hex');
    const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
    const expiresAt = new Date(Date.now() + TOKEN_TTL_MINUTES * 60 * 1000);

    const user = await prisma.user.upsert({
        where: { email },
        update: {},
        create: { email },
    });

    await prisma.magicLinkToken.create({
        data: {
            tokenHash,
            expiresAt,
            userId: user.id,
        },
    });

    return { user, rawToken, expiresAt };
}