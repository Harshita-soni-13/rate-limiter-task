
export const getData = (req, res) => {
    const userId = req.headers['userid'];
    const clientIp = req.ip || 
                    req.connection.remoteAddress || 
                    req.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
                    'unknown';
    
    // Sample data response
    const responseData = {
        message: 'Successfully retrieved data',
        timestamp: new Date().toISOString(),
        userId: userId,
        clientIp: clientIp,
        data: {
            items: [
                { id: 1, name: 'Item 1', category: 'electronics' },
                { id: 2, name: 'Item 2', category: 'books' },
                { id: 3, name: 'Item 3', category: 'clothing' }
            ],
            totalItems: 3,
            serverInfo: {
                version: '1.0.0',
                environment: process.env.NODE_ENV || 'development'
            }
        }
    };
    
    res.status(200).json(responseData);
};