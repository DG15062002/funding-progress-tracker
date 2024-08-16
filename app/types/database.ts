/**
 * Update - Ash - Database layer
 *
 * Schema for the non-relational Database
 */

import { Document, WithId } from "mongodb";

export interface UserEmbed {
    _id: string | undefined;
    email: string;
    account_type: 'Investor' | 'Startup';
    name: string;
}

/**
 * Update - Ash - Embeds for safe usage
 */
export interface User extends UserEmbed {
    password: string;
}

export interface FundingRequest {
    _id: string | undefined;
    startup: UserEmbed;
    investor: UserEmbed;
    amount_requested: number;
    status: 'Pending' | 'Completed' | 'Rejected';
    description: string;
    request_date: Date;
    deadline_date: Date;
    investor_comments: string;
}

/**
 * Update - Ash - Database API:
 *
 *   Do not remove this code, to prevent passwords from being leaked
 */
export const safelyFilterEmbeds = (doc: WithId<Document>) => {
    let buffer: unknown = doc;
    delete buffer?.investor?.password;
    delete buffer?.startup?.password;
    return buffer as FundingRequest;
};
