/**
 * Update - Ash - Search parameters in API requests
 */

// Casing here is in the MongoDB format directly
export const SearchParameters = {
    user_id: 'user_id',
    startup_id: 'startup_id',
    only_upcoming: 'only_upcoming',
    only_pending: 'only_pending',
    account_type: 'account_type',
};

/**
 * Loads all funding request amounts by their status
 */
export interface FundingRequestAmounts
{
    Pending: number;
    Completed: number;
    Rejected: number;
    total: number;
};

