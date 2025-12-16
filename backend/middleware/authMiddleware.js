const jwt = require('jsonwebtoken');
const fs = require('fs');

const protect = (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = decoded;

            const logMsg = `[${new Date().toISOString()}] Auth Success. User: ${JSON.stringify(decoded)}\n`;
            fs.appendFileSync('debug_auth.log', logMsg);

            return next();
        } catch (error) {
            console.error(error);
            const logMsg = `[${new Date().toISOString()}] Auth Failed: ${error.message}\n`;
            fs.appendFileSync('debug_auth.log', logMsg);
            return res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    if (!token) {
        fs.appendFileSync('debug_auth.log', `[${new Date().toISOString()}] No Token Provided\n`);
        return res.status(401).json({ message: 'Not authorized, no token' });
    }
};

const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
            fs.appendFileSync('debug_auth.log', `[${new Date().toISOString()}] Authorize Failed: No req.user\n`);
            return res.status(401).json({ message: 'Not authorized' });
        }
        if (!roles.includes(req.user.role)) {
            fs.appendFileSync('debug_auth.log', `[${new Date().toISOString()}] Authorize Failed. Role: ${req.user.role}, Required: ${roles}\n`);
            return res.status(403).json({
                message: `User role ${req.user.role} is not authorized to access this route`
            });
        }
        next();
    };
};

module.exports = { protect, authorize };
