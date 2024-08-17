import clientPromise from '@/app/lib/mongodb';
import { safelyFilterEmbedsForUsers, UserEmbed } from '@/app/types/database';
import { NextResponse } from 'next/server';

const DB = process.env.MONGODB_DATABASE;
const USERS = process.env.DATABASE_USERS_COLLECTION;

/**
 * Update - Ash:
 *     This route can be used for all investor operations
 *         It can be used to check if an investor exists or not
 *         And it can be used to load all investors
 */
export async function GET(req: Request) {
    try {
        const url = new URL(req.url);
        const id = url.pathname.split('/').pop();

        const client = await clientPromise;
        const db = client.db(DB);
        let data: UserEmbed[] | UserEmbed | null;

        // Loading only the given investor
        if (id) {
            let buffer = await db
                .collection(USERS)
                .findOne({ _id: id, account_type: 'Investor' });
            if (buffer) {
                let temp = safelyFilterEmbedsForUsers(buffer);
                data = temp;
            } else {
                data = null;
            }
        }
        // Loading all investors
        else {
            data = await db
                .collection(USERS)
                .find({ account_type: 'Investor' })
                .map(safelyFilterEmbedsForUsers)
                .toArray();
        }

        return NextResponse.json(data);
    } catch (e) {
        console.error(e);
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 },
        );
    }
}
