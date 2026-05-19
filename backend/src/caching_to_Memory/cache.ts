 // in-memory cache: it will save data in memory without looking or saving into database
 // rate Limiter: it is for how many request sended by a users.. i mean request restication
 // in production: use redis
 export class MemoryCaching {
    private cache:Map<string,{data:any,timestamp:number}> // type defination= key is string and value is data and timestamp..

    constructor() {
       this.cache = new Map()
    }
    set(key:string, value:any,ttl:number = 60000):void {
        // ttl = time to live
        this.cache.set(key,{
            data:value,
            timestamp:Date.now() + ttl
        })

    }
    get(key:string):any {
        const item = this.cache.get(key)
        if(!item) return null
        if(Date.now() > item.timestamp) {
            this.cache.delete(key)
            return null
        }
        return item.data
    }
    clear():void {
        this.cache.clear()
    }
 }