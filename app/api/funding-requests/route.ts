import clientPromise from '@/app/lib/mongodb';
import { NextResponse } from 'next/server';

const DB = process.env.MONGODB_DATABASE;

export async function GET(request: Request) {
    try {
        const client = await clientPromise;
        const db = client.db(DB);

        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id')!;
        const onlyUpcoming = searchParams.get('only_upcoming') === 'true';
        const is_startup = searchParams.get('is_startup') === 'true';

        interface Query {
            s_uid?: string; 
            i_uid?: string;
            status?: { $in: string[] };
        }

        let query: Query={};

        if (is_startup){
            query.s_uid = id;
        }
        else{
            query.i_uid=id;
        }

        if (onlyUpcoming) {
            query.status = { $in: ['pending', 'rejected'] };
        }

        const data = await db.collection('funding_requests').find(query).toArray();

        return NextResponse.json(data);
    } catch (e) {
        console.error(e);
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 },
        );
    }
}
