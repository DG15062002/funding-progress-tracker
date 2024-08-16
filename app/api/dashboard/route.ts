// app/api/dashboard/route.js

import clientPromise from '@/app/lib/mongodb';
import { safelyFilterEmbeds } from '@/app/types/database';
import { NextResponse } from 'next/server';

const DB = process.env.MONGODB_DATABASE;
const FR = process.env.DATABASE_FUNDING_REQUESTS_COLLECTION;

export async function GET() {
    try {
        const client = await clientPromise;
        const db = client.db(DB);

        // Update - Ash - Database API
        const fundingRequest = db.collection(FR).find().map(safelyFilterEmbeds);

        const data = await fundingRequest.toArray();
        return NextResponse.json(data);
    } catch (e) {
        console.error(e);
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 },
        );
    }
}
