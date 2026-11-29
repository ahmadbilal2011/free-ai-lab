#!/usr/bin/env bash
# free-ai-lab - Job Hunter: Gotenberg turns the tailored CV (HTML) into a PDF. Free, open source, private to the server.
#   bash install-gotenberg.sh
set -euo pipefail
docker network inspect jarvis >/dev/null 2>&1 || { echo "✗ Docker network 'jarvis' not found (Lesson 05/06)."; exit 1; }
docker rm -f gotenberg >/dev/null 2>&1 || true
docker run -d --name gotenberg --restart unless-stopped --network jarvis --memory 768m \
  --security-opt no-new-privileges gotenberg/gotenberg:8 >/dev/null
echo "Waiting for Gotenberg…"
for i in $(seq 1 30); do
  code=$(docker exec n8n node -e "fetch('http://gotenberg:3000/health').then(r=>console.log(r.status)).catch(()=>console.log(0))" 2>/dev/null || echo 0)
  [ "$code" = 200 ] && break; sleep 2
done
[ "$code" = 200 ] && echo "✓ Gotenberg ready: n8n reaches it at http://gotenberg:3000 (no public port opened)" \
                  || { echo "✗ n8n can't reach Gotenberg yet: docker logs --tail 30 gotenberg"; exit 1; }
