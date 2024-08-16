import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import clientPromise from '@/app/lib/mongodb';

const DB = process.env.MONGODB_DATABASE;

export async function POST(request: Request) {
    const { name, email, password, userType } = await request.json();

    try {
        const client = await clientPromise;
        const db = client.db(DB);

        const existingUser = await db.collection('users').findOne({ email });

        if (existingUser) {
            return NextResponse.json({ error: 'User already exists' }, { status: 400 });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = {
            name,
            email,
            password: hashedPassword,
            userType, 
            createdAt: new Date(),
        };

        await db.collection('users').insertOne(newUser);

        console.log('New User Data:', { email, password: hashedPassword });

        return NextResponse.json({ message: 'User registered successfully' }, { status: 201 });
    } catch (e) {
        console.error(e);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
