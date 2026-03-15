import { Router } from 'express';
import { redisClient } from '../config/redis.js';
import LocationLog from '../models/LocationLog.js';

const router = Router();

router.get("/latest", async (req, res) => {
    try {
        const keys = await redisClient.keys('last_pos:*');

        if(keys.length===0) return res.json([]);

        const locations = await Promise.all(
            keys.map(async (key)=>{
                const data = await redisClient.get(key);
                return data ? JSON.parse(data) : null;
            })
        )
        res.json(locations.filter(l => l !== null));
        
    } catch (error) {
        res.status(500).json({ message: "Redis verisi çekilemedi", error });
    }
}  )

router.get("/history/:userId", async (req, res) => {
    try {
        const { userId } = req.params;
        const history = await LocationLog.find({ userId }).sort({ timestamp: -1 }).limit(100);
        res.json(history);
    } catch (error) {
        res.status(500).json({ message: "Redis verisi çekilemedi", error });
    }
})

export default router;