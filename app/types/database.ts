/**
 * Update - Ash - Database layer
 *
 * Schema for the non-relational Database
 */

import { Document, WithId } from 'mongodb';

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
    request_date: Date | string;
    deadline_date: Date | string;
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

export const safelyFilterEmbedsForUsers = (doc: WithId<Document>) => {
    let buffer: unknown = doc;
    delete buffer?.password;
    return buffer as UserEmbed;
};

/**
 * Update - Ash - Safely export dates to mongodb
 */
export const safelyExportDates = (doc: FundingRequest) => {
    let buffer: FundingRequest = Object.assign({}, doc);
    if (buffer.request_date instanceof Date && buffer.request_date) {
        buffer.request_date = buffer.request_date.toISOString();
    }
    if (buffer.deadline_date instanceof Date && buffer.deadline_date) {
        buffer.deadline_date = buffer.deadline_date.toISOString();
    }
    return buffer;
};

/**
 * Update - Ash - Safely import dates to JS
 */
export const safelyImportDates = (doc: FundingRequest) => {
    let buffer: FundingRequest = Object.assign({}, doc);
    if (typeof buffer.request_date === 'string') {
        buffer.request_date = new Date(doc.request_date);
    }
    if (typeof buffer.deadline_date === 'string') {
        buffer.deadline_date = new Date(doc.deadline_date);
    }
    return buffer;
};
