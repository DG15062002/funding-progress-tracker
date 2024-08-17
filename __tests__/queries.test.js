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
        //console.log( data );

        expect( data ).toBeInstanceOf( Array );
    } );

    it( 'Query to load all pending funding requests for all investors', async () =>
        {
            const query = {};
            query.status = 'Pending';

            const fundingRequest = db.collection( FR ).find(query);    
            const data = await fundingRequest.toArray();
            console.log( data );
    
            expect( data ).toBeInstanceOf( Array );
        } );

    it( 'Query to load funding requests that are not Completed for a particular investor', async () =>
        {
            const query = {};
            query.status = { $in: ['Pending', 'Rejected'] };
            query['startup._id'] = 'i2';

            const fundingRequest = db.collection( FR ).find(query);    
            const data = await fundingRequest.toArray();
            //console.log( data );
    
            expect( data ).toBeInstanceOf( Array );
        } );

    it( 'Query to load funding requests that are not Completed and deadline has not passed yet', async () =>
        {
            const query = {};
            query.status = { $in: ['Pending', 'Rejected'] };
            date_today= "2013-09-12T20:15:31Z";//assuming that today's date is 12th Sept 2013.
            query.deadline_date= { $gte: date_today};
            const fundingRequest = db.collection( FR ).find(query);    
            const data = await fundingRequest.toArray();
            //console.log( data );
    
            expect( data ).toBeInstanceOf( Array );
        } );
        
    it( 'Query to load all investors', async () =>
        {
            const query = {account_type: 'Investor'}
            const fundingRequest = db.collection( USERS ).find(query);
    
            const data = await fundingRequest.toArray();
            //console.log( data );
    
            expect( data ).toBeInstanceOf( Array );
        } );

} );

/**
 * Feel free to ask me if you have any questions
 */