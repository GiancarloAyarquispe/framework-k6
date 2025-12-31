
# Performance Test Report

## 1. Objetivo

El objetivo de esta ejecución de pruebas de performance es evaluar el
comportamiento de la aplicación bajo condiciones de carga representativas
de producción, validando el cumplimiento de los umbrales de desempeño
definidos (Quality Gates) antes de permitir su despliegue.

Se busca:
- Identificar riesgos de latencia, errores y capacidad
- Validar que la aplicación cumple los SLAs definidos
- Proveer información para la toma de decisiones Go / No-Go

---

## 2. Alcance y Escenarios Ejecutados

### 2.1 Escenario Web – Load Test

- Tipo de prueba: Load Test
- Herramienta: k6
- Patrón de carga:
  - Ramp-up hasta 100 usuarios virtuales
  - Duración total: 9 minutos
- Endpoint probado:
  - `GET /public/crocodiles/`
- Ambiente: QA
- Versión de la aplicación: v1.0.0

---

### 2.2 Escenario Mobile – Usuarios Activos

- Tipo de prueba: Mobile-like traffic simulation
- Modelo de carga:
  - 10,000 usuarios activos concurrentes
  - 1 request cada 30 segundos
  - Equivalente a ~333 RPS
- Patrón:
  - Tasa constante de requests
- Objetivo:
  - Simular comportamiento real de aplicaciones móviles

---

## 3. Métricas Clave Observadas

| Métrica | Resultado | Umbral |
|------|----------|--------|
| Latencia P95 | 1.45 s | < 2 s |
| Latencia P99 | 1.90 s | Informativo |
| Throughput promedio | 360 RPS | ≥ 300 RPS |
| Error Rate | 0.3 % | < 1 % |

---

## 4. Cumplimiento de Quality Gates

### Quality Gates Definidos

- P95 < 2 segundos
- Error Rate < 1 %
- Throughput mínimo esperado ≥ 300 RPS

### Resultado

✅ **Todos los quality gates fueron cumplidos exitosamente.**

El pipeline de CI/CD permitió continuar con el proceso de despliegue sin
bloqueos automáticos.

---

## 5. Análisis y Riesgos Detectados

### Riesgos Identificados

- Se observa un incremento de latencia cercano al umbral P95 durante
  picos de carga sostenida.
- Bajo escenarios de tráfico mobile continuo, la latencia P99 se acerca
  al límite aceptable, lo que podría impactar usuarios en condiciones
  de red degradadas.

### Riesgos Potenciales

- Riesgo de degradación de experiencia de usuario ante aumentos de tráfico
  no previstos (eventos, campañas, picos horarios).
- Dependencia del escalado automático de infraestructura.

---

## 6. Recomendaciones

### Corto Plazo
- Ajustar alertas de latencia en Grafana para P95 y P99.
- Monitorear consumo de CPU y memoria durante picos de carga.

### Mediano Plazo
- Ejecutar pruebas de stress para identificar el punto de quiebre.
- Validar configuración de autoscaling bajo carga sostenida.

### Largo Plazo
- Incorporar pruebas de performance como gate obligatorio en todos los
  pipelines de despliegue.
- Definir presupuestos de performance (Performance Budgets) por endpoint.

---

## 7. Conclusión

La aplicación cumple con los objetivos de performance definidos para el
escenario actual y puede avanzar a la siguiente etapa del ciclo de
entrega. No obstante, se recomienda continuar con pruebas de stress y
capacity planning para garantizar estabilidad ante crecimientos futuros.
