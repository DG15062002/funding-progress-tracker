import clientPromise from '@/app/lib/mongodb';
import { safelyFilterEmbeds } from '@/app/types/database';
import { NextResponse } from 'next/server';

const DB = process.env.MONGODB_DATABASE;
const USERS = process.env.DATABASE_USERS_COLLECTION;

export async function GET() {
    try {
        const client = await clientPromise;
        const db = client.db(DB);

        const data = await db.collection(USERS).find({account_type: 'Investor'}).map(safelyFilterEmbeds).toArray();

        return NextResponse.json(data);
    } catch (e) {
        console.error(e);
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 },
        );
    }
}
