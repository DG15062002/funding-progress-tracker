/**
 * Update - Ash - Database query testing
 */

const { MongoClient } = require( 'mongodb' );

const DB = process.env.MONGODB_DATABASE;
const FR = process.env.DATABASE_FUNDING_REQUESTS_COLLECTION;
const USERS = process.env.DATABASE_USERS_COLLECTION;

describe( 'Database query testing for database team', () =>
{
    let connection;
    let db;

    beforeAll( async () =>
    {
        connection = await MongoClient.connect( process.env.MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        } );
        db = connection.db( process.env.MONGODB_DATABASE );
    } );

    afterAll( async () =>
    {
        await connection.close();
    } );

    /**
     * Update - Ash
     * 
     *   This is a simple test for query
     *   Copy this test for other queries
     */
    it( 'Query to load all funding requests', async () =>
    {
        const fundingRequest = db.collection( FR ).find( {} );

        const data = await fundingRequest.toArray();
        console.log( data );

        expect( data ).toBeInstanceOf( Array );
    } );


} );

/**
 * Feel free to ask me if you have any questions
 */