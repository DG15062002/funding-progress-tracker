import clientPromise from '@/app/lib/mongodb';
import { NextResponse } from 'next/server';
import { Document, FindCursor, WithId } from 'mongodb';
import {
    FundingRequestAmounts,
    SearchParameters,
} from '@/app/types/api-requests';
import { FundingRequest, UserEmbed } from '@/app/types/database';

const DB = process.env.MONGODB_DATABASE;
const FR = process.env.DATABASE_FUNDING_REQUESTS_COLLECTION;
const USERS = process.env.DATABASE_USERS_COLLECTION;

/**
 * Update - Ash:
 *     This route handles all funding statistics queries
 *     It can be used for all Investor/Startup stats specified in my spec sheet
 *
 *     I am using 2 queries, so only the id/email field is required here
 */
export async function GET(request: Request) {
    try {
        const client = await clientPromise;
        const db = client.db(DB);

        const { searchParams } = new URL(request.url);
        const id = searchParams.get(SearchParameters.id);
        let user: WithId<Document> | null, safeUser: UserEmbed;
        let isStartup = false;

        if (id === null) {
            let email = searchParams.get(SearchParameters.email);

            if (email === null) {
                return NextResponse.json(
                    { error: 'No user ID/email provided' },
                    { status: 400 },
                );
            } else {
                user = await db.collection(USERS).findOne({ email });
            }
        } else {
            user = await db.collection(USERS).findOne({ _id: id });
        }

        if (user === null) {
            return NextResponse.json(
                { error: 'No such user found' },
                { status: 400 },
            );
        } else {
            let buffer: unknown = user;
            safeUser = buffer as UserEmbed;
            isStartup = safeUser.account_type === 'Startup';
        }

        interface Query {
            status?: string;
            'startup._id'?: string;
            'investor._id'?: string;
        }
        const query: Query = {};

        if (isStartup) {
            query['startup._id'] = safeUser._id;
        } else {
            query['investor._id'] = safeUser._id;
        }

        const fundingRequest = await db.collection(FR).find(query).toArray();

        let amounts: FundingRequestAmounts = {
            total: 0,
            Completed: 0,
            Pending: 0,
            Rejected: 0,
        };

        let buffer: unknown, temp: FundingRequest;

        fundingRequest.forEach((doc: Document) => {
            buffer = doc;
            temp = buffer as FundingRequest;
            switch (temp.status) {
                case 'Pending':
                    amounts.Pending += temp.amount_requested;
                    break;
                case 'Completed':
                    amounts.Completed += temp.amount_requested;
                    break;
                case 'Rejected':
                    amounts.Rejected += temp.amount_requested;
                    break;
            }
            amounts.total += temp.amount_requested;
        });

        return NextResponse.json(amounts);
    } catch (e) {
        console.error(e);
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 },
        );
    }
}
