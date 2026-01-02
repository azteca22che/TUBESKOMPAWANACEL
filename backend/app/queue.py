import redis

r = redis.Redis(host="redis", port=6379, decode_responses=True)

def ambil_antrian(poli):
    key = f"antrian:{poli}"
    return r.incr(key)