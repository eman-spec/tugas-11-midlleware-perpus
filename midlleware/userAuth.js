const validateAPI = process.env.API_KEY || '12345'

const auth = (req, res, next) => {
    const key = req.get('x-api-key')

    if (!key) {
        return res.status(401).json({
            error: 'API key missing'
        })
    }

    if (key !== validateAPI) {
        return res.status(403).json({
            error: 'Invalid API key'
        })
    }

    next()
}

module.exports = auth