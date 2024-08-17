import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import clientPromise from '@/app/lib/mongodb';
import { User } from '@/app/types/database';

const DB = process.env.MONGODB_DATABASE;
const USERS = process.env.DATABASE_USERS_COLLECTION;

export async function POST(request: Request) {
    const { name, email, password, userType } = await request.json();

    try {
        const client = await clientPromise;
        const db = client.db(DB);

        const existingUser = await db.collection(USERS).findOne({ email });

        if (existingUser) {
            return NextResponse.json(
                { error: 'User already registered!' },
                { status: 400 },
            );
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser: User = {
            name,
            email,
            password: hashedPassword,
            account_type: userType,
            created_at: new Date(),
        };

        await db.collection(USERS).insertOne(newUser);

        console.log('New User Data:', { email, password: hashedPassword });

        return NextResponse.json(
            { message: 'User registered successfully' },
            { status: 201 },
        );
    } catch (e) {
        console.error(e);
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 },
        );
    }
}
