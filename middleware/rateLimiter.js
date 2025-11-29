
const userStore = new Map();
const ipStore = new Map();


const getCurrentMinute = () => Math.floor(Date.now() / 60000);

// User rate limiter middleware
export const userRateLimiter = (req, res, next) => {
    const userId = req.headers['userid'];
    
    if (!userId) {
        return res.status(400).json({ 
            error: 'User ID header is required. Please include userId header.' 
        });
    }
    
    const currentMinute = getCurrentMinute();
    const userKey = `user:${userId}`;
    
    // Initialize or update user request count
    if (!userStore.has(userKey)) {
        userStore.set(userKey, { minute: currentMinute, count: 1 });
    } else {
        const userData = userStore.get(userKey);
        
        // Reset count if we're in a new minute
        if (userData.minute !== currentMinute) {
            userData.minute = currentMinute;
            userData.count = 1;
        } else {
            userData.count++;
        }
    }
    
    const userData = userStore.get(userKey);
    
    // Check if user exceeded limit (5 requests per minute)
    if (userData.count > 5) {
        return res.status(429).json({ 
            error: 'Too many requests',
            message: 'User rate limit exceeded. Maximum 5 requests per minute allowed.',
            retryAfter: 60
        });
    }
    
    // Add rate limit headers
    res.set({
        'X-RateLimit-User-Limit': 5,
        'X-RateLimit-User-Remaining': 5 - userData.count,
        'X-RateLimit-User-Reset': 60
    });
    
    next();
};

// IP rate limiter middleware
export const ipRateLimiter = (req, res, next) => {
    // Get client IP address
    const clientIp = req.ip || 
                    req.connection.remoteAddress || 
                    req.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
                    'unknown';
    
    const currentMinute = getCurrentMinute();
    const ipKey = `ip:${clientIp}`;
    
    // Initialize or update IP request count
    if (!ipStore.has(ipKey)) {
        ipStore.set(ipKey, { minute: currentMinute, count: 1 });
    } else {
        const ipData = ipStore.get(ipKey);
        
        // Reset count if we're in a new minute
        if (ipData.minute !== currentMinute) {
            ipData.minute = currentMinute;
            ipData.count = 1;
        } else {
            ipData.count++;
        }
    }
    
    const ipData = ipStore.get(ipKey);
    
    // Check if IP exceeded limit (20 requests per minute)
    if (ipData.count > 20) {
        return res.status(429).json({ 
            error: 'Too many requests',
            message: 'IP rate limit exceeded. Maximum 20 requests per minute allowed.',
            retryAfter: 60
        });
    }
    
    // Add rate limit headers
    res.set({
        'X-RateLimit-IP-Limit': 20,
        'X-RateLimit-IP-Remaining': 20 - ipData.count,
        'X-RateLimit-IP-Reset': 60
    });
    
    next();
};

// Combined rate limiter middleware that checks both user and IP limits
export const combinedRateLimiter = [userRateLimiter, ipRateLimiter];