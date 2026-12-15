# Matriz de trazabilidad de pruebas

## 1. Información general

- Proyecto: QA Automation E2E & API
- Versión: 2.0
- Framework: Cypress
- Aplicación web: SauceDemo
- API REST: Swagger Petstore
- Integración continua: GitHub Actions
- Estrategia: Pruebas basadas en riesgos (Risk-Based Testing)
- Fecha de ejecución: 14/12/2026

## 2. Objetivo

Garantizar la trazabilidad entre los requerimientos funcionales,
los escenarios de prueba automatizados, los resultados de
ejecución y las evidencias generadas.

## 3. Criterios de priorización

- Alta: funcionalidades críticas para el negocio, autenticación,
  integridad de datos y continuidad del flujo principal.
- Media: validaciones funcionales, escenarios alternativos
  y manejo de errores.
- Baja: funcionalidades de impacto reducido.

## 4. Trazabilidad de pruebas E2E

| ID | Requerimiento | Escenario | Prioridad | Archivo | Estado |
|---|---|---|---|---|---|
| E2E-001 | REQ-UI-01 | Flujo completo de compra | Alta | purchase.cy.js | PASS |
| E2E-002 | REQ-UI-02 | Credenciales inválidas | Alta | login.cy.js | PASS |
| E2E-003 | REQ-UI-02 | Usuario bloqueado | Alta | login.cy.js | PASS |
| E2E-004 | REQ-UI-03 | Eliminar producto del carrito | Media | cart.cy.js | PASS |
| E2E-005.1 | REQ-UI-04 | Validar nombre obligatorio | Media | checkout.cy.js | PASS |
| E2E-005.2 | REQ-UI-04 | Validar apellido obligatorio | Media | checkout.cy.js | PASS |
| E2E-005.3 | REQ-UI-04 | Validar código postal obligatorio | Media | checkout.cy.js | PASS |
| E2E-006 | REQ-UI-05 | Cancelar proceso de compra | Media | checkout.cy.js | PASS |

## 5. Trazabilidad de pruebas API

| ID | Requerimiento | Escenario | Método | Prioridad | Archivo | Estado |
|---|---|---|---|---|---|---|
| API-001 | REQ-API-01 | Crear usuario | POST | Alta | user.cy.js | PASS |
| API-002 | REQ-API-02 | Consultar usuario | GET | Alta | user.cy.js | PASS |
| API-003 | REQ-API-03 | Actualizar usuario | PUT | Alta | user.cy.js | PASS |
| API-004 | REQ-API-03 | Consultar usuario actualizado | GET | Alta | user.cy.js | PASS |
| API-005 | REQ-API-04 | Eliminar usuario | DELETE | Alta | user.cy.js | PASS |
| API-006 | REQ-API-04 | Verificar eliminación | GET | Alta | user.cy.js | PASS |
| API-007 | REQ-API-05 | Consultar usuario inexistente | GET | Media | userNegative.cy.js | PASS |
| API-008 | REQ-API-05 | Eliminar usuario inexistente | DELETE | Media | userNegative.cy.js | PASS |
| API-009 | REQ-API-06 | Validar contrato JSON con AJV | GET | Alta | userContract.cy.js | PASS |

## 6. Resumen de cobertura

| Indicador | Resultado |
|---|---:|
| Escenarios E2E identificados | 8 |
| Escenarios API identificados | 9 |
| Total de escenarios identificados | 17 |
| Pruebas ejecutables en Cypress | 12 |
| Pruebas aprobadas | 12 |
| Pruebas fallidas | 0 |
| Pruebas omitidas | 0 |
| Tasa de aprobación | 100% |
| Vulnerabilidades reportadas localmente por npm audit | 0 |

Nota: Los escenarios API-001 a API-006 se encuentran
agrupados en una única prueba del ciclo de vida del usuario.

## 7. Evidencias de ejecución

- Reporte HTML: cypress/reports/index.html
- Capturas: cypress/screenshots/
- Videos: cypress/videos/
- Evidencias API: cypress/evidence/api/
- Evidencias de seguridad: cypress/evidence/security/
- Artefacto CI: qa-automation-evidence

Ejecución de GitHub Actions:
https://github.com/vzambrano24/qa-automation-e2e-api/actions/runs/49423081535

## 8. Criterios de salida

- 100% de aprobación de las pruebas automatizadas definidas.
- Ninguna prueba fallida.
- Ninguna vulnerabilidad alta o crítica reportada por npm audit.
- Generación de reportes y evidencias.
- Ejecución satisfactoria del pipeline de integración continua.

## 9. Riesgos y limitaciones

- Dependencia de aplicaciones y servicios públicos externos.
- Posible indisponibilidad temporal de SauceDemo o Petstore.
- Cambios externos en interfaces o contratos de servicios.
- Uso de infraestructura y datos compartidos en Petstore.
- La cobertura corresponde al alcance definido y no representa
  la totalidad de las funcionalidades de las aplicaciones.
- Las evidencias del pipeline tienen una retención de 15 días.

## 10. Conclusión

La ejecución local y remota permitió validar satisfactoriamente
los flujos principales, escenarios negativos, validaciones
de campos obligatorios y contratos JSON.

La integración continua facilita la detección temprana de
regresiones y vulnerabilidades en las dependencias, fortaleciendo
la mantenibilidad, trazabilidad y reproducibilidad del framework.