import { redis } from "../config/redis"

export const checkRateLimits = async (apiKeyId: string, limit: number): Promise<boolean> => {
    const now = Date.now()
    const windowStart = now - 60 * 1000
    const key = `rate_limit:${apiKeyId}`
    const multi = redis.multi()
    multi.zremrangebyscore(key, 0, windowStart)
    multi.zadd(key, now, `${now}-${Math.random()}`)
    multi.zcard(key)
    const results = await multi.exec()
    if (!results) return true
    const count = results[2][1] as number

    if (count > limit) {
        redis.zrem(key, `${now}-${Math.random()}`)
        return true
    }
    redis.expire(key, 60)
    return false
}