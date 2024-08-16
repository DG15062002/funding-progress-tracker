import clientPromise from '@/app/lib/mongodb';
import { safelyFilterEmbeds } from '@/app/types/database';
import { NextResponse } from 'next/server';

const DB = process.env.MONGODB_DATABASE;
const FR = process.env.DATABASE_FUNDING_REQUESTS_COLLECTION;

export async function GET(request: Request) {
    try {
        const client = await clientPromise;
        const db = client.db(DB);

        const { searchParams } = new URL(request.url);
        const id = searchParams.get('user_id')!;
        const onlyUpcoming = searchParams.get('only_upcoming') === 'true';
        const isStartup = searchParams.get('is_startup') === 'true';

        interface Query {
            'startup._id'?: string;
            'investor._id'?: string;
            status?: { $in: string[] };
            deadline_date?: {$gte: string}
        }
        
        let query: Query={};

        if (isStartup){
            query['startup._id'] = id;
        }
        else{
            query['investor._id']=id;
        }

        if (onlyUpcoming) {
            const today = new Date().toISOString();
            query.deadline_date = {$gte: today};
            query.status = { $in: ['pending', 'rejected'] };
        }

        const data = await db.collection(FR).find(query).map(safelyFilterEmbeds).toArray();

        return NextResponse.json(data);
    } catch (e) {
        console.error(e);
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 },
        );
    }
}
