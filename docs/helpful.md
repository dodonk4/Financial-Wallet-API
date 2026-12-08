# How to check Redis jobs

docker compose exec -T redis redis-cli ZRANGE bull:notifications:prioritized 0 -1

docker compose exec -T redis redis-cli HGETALL "bull:notifications:<jobId>"