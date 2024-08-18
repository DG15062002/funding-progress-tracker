import clientPromise from '@/app/lib/mongodb';
import { SearchParameters } from '@/app/types/api-requests';
import {
    FundingRequest,
    safelyFilterEmbeds,
    safelyImportDates,
    UserEmbed,
} from '@/app/types/database';
import { Document, WithId } from 'mongodb';
import { NextResponse } from 'next/server';

const DB = process.env.MONGODB_DATABASE;
const FR = process.env.DATABASE_FUNDING_REQUESTS_COLLECTION;
const USERS = process.env.DATABASE_USERS_COLLECTION;

/**
 * Update - Ash:
 *     This route handles all funding request queries
 *     It can be used for all major DB operations specified in my spec sheet
 *
 *     I am using 2 queries, so only the id/email field is required here
 *     @see SearchParameters to filter data results
 *
 *     Send user_id if loading funding request from startups/investors
 *     Send id if loading funding request directly by its id
 */
export async function GET(request: Request) {
    try {
        const client = await clientPromise;
        const db = client.db(DB);

        const { searchParams } = new URL(request.url);
        const id = searchParams.get(SearchParameters.id);

        /**
         * Update - Ash:
         *     A single funding request will be sent directly if the ID field is provided
         */
        if (id !== null) {
            const data = await db.collection(FR).findOne({ _id: id });
            if (!data) {
                return NextResponse.json(
                    { error: `Funding request ${id} not found` },
                    { status: 400 },
                );
            } else {
                let buffer: unknown = data;
                let safeData = buffer as FundingRequest;
                return NextResponse.json(safelyImportDates(safeData));
            }
        }

        const userId = searchParams.get(SearchParameters.user_id);
        let user: WithId<Document> | null = null,
            safeUser: UserEmbed | null = null;
        let isStartup = false;

        if (userId === null) {
            let email = searchParams.get(SearchParameters.email);

            if (email !== null) {
                user = await db.collection(USERS).findOne({ email });
            }
        } else {
            user = await db.collection(USERS).findOne({ _id: userId });
        }

        if (user !== null) {
            let buffer: unknown = user;
            safeUser = buffer as UserEmbed;
            isStartup = safeUser.account_type === 'Startup';
        }

        const onlyUpcoming =
            searchParams.get(SearchParameters.only_upcoming) !== null;
        const onlyPending =
            searchParams.get(SearchParameters.only_pending) !== null;
        interface Query {
            'startup._id'?: string;
            'investor._id'?: string;
            status?: string | { $in: string[] };
            deadline_date?: { $gte: string };
        }

        let query: Query = {};

        if (safeUser) {
            // Only load funding requests for given startup
            if (isStartup) {
                query['startup._id'] = safeUser._id;
            }
            // Only load funding requests for given investor
            else {
                query['investor._id'] = safeUser._id;
            }
        }

        /**
         * Only load funding requests due for future
         * Update Ash:
         *   Only Pending and Completed funding requests need to be shown
         *   Not rejected
         */
        if (onlyUpcoming) {
            const today = new Date().toISOString();
            query.deadline_date = { $gte: today };
            if (onlyPending) {
                query.status = 'Pending';
            } else query.status = { $in: ['Pending', 'Completed'] };
        }

        // Only load funding requests that are pending
        else if (onlyPending) {
            query.status = 'Pending';
        }

        const data = await db
            .collection(FR)
            .find(query)
            .map(safelyFilterEmbeds)
            .toArray();

        return NextResponse.json(data.map(safelyImportDates));
    } catch (e) {
        console.error(e);
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 },
        );
    }
}

/**
 * Create a new funding request
 */
export async function POST(request: Request) {
    try {
        const client = await clientPromise;
        const db = client.db(DB);

        const { email, amount, description, daysDue } = await request.json();
        const startupEmail = ''; // Replace with logic to get startup email if needed

        // Calculate the next serial number
        const lastRequest = await db.collection(FR).find().sort({ _id: -1 }).limit(1).toArray();
        // const nextSNo = lastRequest.length > 0 ? lastRequest[0]._id + 1 : 1;

        const newRequest: FundingRequest = {
            _id: '',
            startup: email,
            investor: email,
            amount_requested: amount,
            status: 'Pending',
            description,
            request_date: new Date().toISOString(),
            deadline_date: new Date(new Date().setDate(new Date().getDate() + parseInt(daysDue, 10))).toISOString(),
            investor_comments: '',
        };

        await db.collection(FR).insertOne(newRequest);
        return NextResponse.json(newRequest);
    } catch (e) {
        console.error(e);
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 },
        );
    }
}

/**
 * Update a funding request's investor comments
 */
export async function PATCH(request: Request) {
    try {
        const client = await clientPromise;
        const db = client.db(DB);

        const { id, investorComments } = await request.json();

        const result = await db.collection(FR).updateOne(
            { _id: id },
            { $set: { investor_comments: investorComments } }
        );

        if (result.matchedCount === 0) {
            return NextResponse.json(
                { error: `Funding request ${id} not found` },
                { status: 400 }
            );
        }

        return NextResponse.json({ message: 'Investor comments updated successfully' });
    } catch (e) {
        console.error(e);
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 },
        );
    }
}

/**
 * Update a funding request's status
 */
export async function PUT(request: Request) {
    try {
        const client = await clientPromise;
        const db = client.db(DB);

        const { id } = new URL(request.url).searchParams;
        const approved = new URL(request.url).searchParams.get('approved');

        const status = approved === 'true' ? 'Completed' : 'Rejected';

        const result = await db.collection(FR).updateOne(
            { _id: id },
            { $set: { status } }
        );

        if (result.matchedCount === 0) {
            return NextResponse.json(
                { error: `Funding request ${id} not found` },
                { status: 400 }
            );
        }

        return NextResponse.json({ message: `Funding request status updated to ${status}` });
    } catch (e) {
        console.error(e);
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 },
        );
    }
}
