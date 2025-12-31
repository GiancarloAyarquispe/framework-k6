Framework de performance testing diseñado para ejecutar pruebas web y mobile

Ejecutar prueba Web
docker run --rm \
-e K6_PROMETHEUS_RW_SERVER_URL=http://host.docker.internal:9090/api/v1/write \
-v $(pwd):/scripts \
grafana/k6 run /scripts/k6/scripts/web-load.js
Ejecutar prueba Mobile
docker run --rm \
-e K6_PROMETHEUS_RW_SERVER_URL=http://host.docker.internal:9090/api/v1/write \
-v $(pwd):/scripts \
grafana/k6 run /scripts/k6/scripts/mobile-load.js
