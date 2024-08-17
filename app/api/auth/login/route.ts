import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import clientPromise from '@/app/lib/mongodb';
import { safelyFilterEmbedsForUsers, UserEmbed } from '@/app/types/database';

const DB = process.env.MONGODB_DATABASE;
const JWT_SECRET = process.env.JWT_SECRET;
const USERS = process.env.DATABASE_USERS_COLLECTION;

export async function POST(request: Request) {
    const { email, password } = await request.json();

    try {
        const client = await clientPromise;
        const db = client.db(DB);

        const user = await db.collection(USERS).findOne({ email });

        if (!user) {
            return NextResponse.json(
                { error: 'Invalid credentials' },
                { status: 401 },
            );
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return NextResponse.json(
                { error: 'Invalid credentials' },
                { status: 401 },
            );
        }

        const token = jwt.sign(
            {
                id: user._id,
                email: user.email,
            },
            JWT_SECRET as string,
            { expiresIn: '1h' },
        );

        const response = NextResponse.json({ message: 'Login successful!' });
        response.cookies.set('token', token, {
            httpOnly: true,
            maxAge: 60 * 60, // 1 hour
        });

        let safeUser: UserEmbed = safelyFilterEmbedsForUsers(user);
        if (safeUser.password) {
            delete safeUser.password;
        }

        response.cookies.set(
            'userdata',
            JSON.stringify(Object.assign({}, safeUser)),
            {
                maxAge: 60 * 60, // 1 hour
            },
        );

        return response;
    } catch (e) {
        console.error(e);
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 },
        );
    }
}
