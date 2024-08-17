/**
 * Update - Ash:
 *     Sessions storage
 *
 *     This API is needed to load userdata to client
 */
import { NextResponse } from 'next/server';

export async function GET(req: Request) {
    try {
        const cookieHeader = req.headers.get('cookie');
        if (!cookieHeader) {
            return NextResponse.json(
                { message: 'Unauthorized' },
                { status: 401 },
            );
        }

        const cookies = Object.fromEntries(
            cookieHeader.split(';').map((cookie) => {
                const [name, value] = cookie.trim().split('=');
                return [name, decodeURIComponent(value)];
            }),
        );

        const userdata = cookies.userdata;
        if (!userdata) {
            return NextResponse.json(
                { message: 'Unauthorized' },
                { status: 401 },
            );
        }

        const parsedUserdata = JSON.parse(userdata);

        return NextResponse.json(parsedUserdata);
    } catch (error) {
        console.error(error);
        return NextResponse.json(
            { message: 'Invalid userdata' },
            { status: 400 },
        );
    }
}
