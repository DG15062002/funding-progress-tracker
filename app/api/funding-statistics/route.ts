import clientPromise from '@/app/lib/mongodb';
import { NextResponse } from 'next/server';
import { FindCursor } from 'mongodb';


const DB = process.env.MONGODB_DATABASE;
const FR = process.env.DATABASE_FUNDING_REQUESTS_COLLECTION;

async function calculateTotalAmount(fundingRequests: FindCursor<any>) {
    let totalAmount = 0;

    try {
        await fundingRequests.forEach(doc => {
            if (doc.amount_requested) {
                totalAmount += doc.amount_requested;
            }
        });
        return totalAmount;
    } catch (err) {
        console.error('Error occurred:', err);
        throw err;
    }
}

export async function GET(request: Request) {
    try {
        const client = await clientPromise;
        const db = client.db(DB);

        const { searchParams } = new URL(request.url);
        const startup_id = searchParams.get('startup_id')!;

        interface Query {
            status?: string;
            'startup._id'?: string;
          }
        const query: Query = {};
        query['startup._id'] = startup_id;


        const fundingRequest = db.collection(FR).find(query);
        query.status = 'Completed';
        const fundingRequestApproved = db.collection(FR).find(query);

        const totalRequested = await calculateTotalAmount(fundingRequest);
        const totalApproved = await calculateTotalAmount(fundingRequestApproved);
        
        const data = {totalFundingRequest: totalRequested, totalFundingApproved: totalApproved}
        return NextResponse.json(data);
    } catch (e) {
        console.error(e);
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 },
        );
    }
}

