import clientPromise from '@/app/lib/mongodb';
import { NextResponse } from 'next/server';

const DB = process.env.MONGODB_DATABASE;

export async function GET() {
    try {
        const client = await clientPromise;
        const db = client.db(DB);

        const data = await db.collection('users').find({acc_type: 'investor'},{projection:{_id:true}}).toArray();

        return NextResponse.json(data);
    } catch (e) {
        console.error(e);
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 },
        );
    }
}
