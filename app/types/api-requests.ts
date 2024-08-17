/**
 * Update - Ash - Search parameters in API requests
 */

/**
 * Update - Ash:
 *     After my major new_routes update,
 *     id on the funding-requests API will refer to funding_request collection
 *     id on stats API will refer to user_id
 *     All other fields should be understandable
 *
 *     Feel free to contact me if there is any confusion
 *
 */
export const SearchParameters = {
    id: 'id', // Same as user_id but only to be used on my new stats route
    email: 'email', // To be used with my new api/funding-requests/stats route only

    user_id: 'user_id',
    startup_id: 'startup_id',
    only_upcoming: 'only_upcoming',
    only_pending: 'only_pending',
    account_type: 'account_type',
};

/**
 * Loads all funding request amounts by their status
 */
export interface FundingRequestAmounts {
    Pending: number;
    Completed: number;
    Rejected: number;
    total: number;
}
