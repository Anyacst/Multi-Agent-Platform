import redis from "../../shared/redis/redis.js"

const protect = async (req,res,next)=>{
    try {
        const sessionId = req.cookies.session
        if(!sessionId) {
            return res.status(400).json({message:"Session not found(Unauthorized)"})
        }
        const data = await redis.get(`session-${sessionId}`)
        if(!data) {
            return res.status(400).json({message:"Session expired"})
        }
        req.user = JSON.parse(data)
        next()
    } catch (error) {
        return res.status(500).json({message:`protect middleware ${error}`})
    }
}

export default protect