============================================================
 PROYECTO DE AUTOMATIZACIÓN DE PRUEBAS E2E Y API REST
 SAUCEDEMO & SWAGGER PETSTORE
 VERSIÓN 2.0
============================================================

1. DESCRIPCIÓN DEL PROYECTO
------------------------------------------------------------

Framework de automatización de pruebas funcionales E2E y
servicios API REST, desarrollado con Cypress, aplicando
buenas prácticas de ingeniería de software, mantenibilidad,
reutilización, trazabilidad y gestión de riesgos.

Ejercicios seleccionados:

- Automatización E2E: Opción 2 - SauceDemo.
- Automatización API: Opción 3 - Swagger Petstore.

2. TECNOLOGÍAS UTILIZADAS
------------------------------------------------------------

- Node.js 26.13.1
- Cypress 16.3.0
- JavaScript
- Chrome
- JSON Schema
- AJV
- Mochawesome Reporter
- Git y GitHub
- GitHub Actions
- npm Audit

3. PATRONES Y BUENAS PRÁCTICAS
------------------------------------------------------------

- Page Object Model (POM).
- Service Object Model.
- Separación de responsabilidades.
- Reutilización de componentes.
- Centralización de selectores.
- Datos de prueba mediante fixtures.
- Pruebas parametrizadas (Data-Driven Testing).
- Validación de contratos JSON.
- Generación de datos dinámicos.
- Limpieza de datos de prueba.
- Configuración centralizada de ambientes.
- Trazabilidad basada en riesgos.
- Integración continua.
- Quality Gate de seguridad de dependencias.

4. ESTRUCTURA DEL PROYECTO
------------------------------------------------------------

qa-automation-e2e-api/
|
|-- .github/
|   |-- workflows/
|       |-- qa-automation.yml
|
|-- cypress/
|   |-- e2e/
|   |   |-- api/
|   |   |   |-- user.cy.js
|   |   |   |-- userNegative.cy.js
|   |   |   |-- userContract.cy.js
|   |   |-- ui/
|   |       |-- purchase.cy.js
|   |       |-- login.cy.js
|   |       |-- cart.cy.js
|   |       |-- checkout.cy.js
|   |-- fixtures/
|   |-- pages/
|   |-- services/
|   |-- schemas/
|   |-- support/
|   |-- utils/
|   |-- evidence/
|   |-- reports/
|   |-- screenshots/
|   |-- videos/
|
|-- docs/
|   |-- traceability-matrix.md
|
|-- .gitignore
|-- cypress.config.js
|-- package.json
|-- package-lock.json
|-- readme.txt
|-- conclusiones.txt

5. REQUISITOS PREVIOS
------------------------------------------------------------

- Node.js compatible con las dependencias del proyecto.
  Versión utilizada: 26.13.1.
- npm.
- Git.
- Google Chrome.
- Conexión a Internet.

6. INSTALACIÓN DEL PROYECTO
------------------------------------------------------------

Paso 1. Clonar el repositorio:

git clone https://github.com/vzambrano24/qa-automation-e2e-api.git

Paso 2. Ingresar al directorio:

cd qa-automation-e2e-api

Paso 3. Instalar las dependencias:

npm ci

Paso 4. Instalar y verificar Cypress:

npx cypress install
npx cypress verify

7. EJECUCIÓN DE PRUEBAS
------------------------------------------------------------

7.1. Ejecutar todas las pruebas E2E y API:

npm run test:all

7.2. Ejecutar únicamente las pruebas E2E:

npm run test:e2e

7.3. Ejecutar únicamente las pruebas API:

npm run test:api

7.4. Abrir Cypress en modo interactivo:

npx cypress open

7.5. Ejecutar análisis de seguridad:

npm audit

7.6. Verificar el Quality Gate de seguridad:

npm audit --audit-level=high

8. COBERTURA DE AUTOMATIZACIÓN E2E
------------------------------------------------------------

Aplicación:
https://www.saucedemo.com/

E2E-001: Flujo completo de compra.
E2E-002: Autenticación con credenciales inválidas.
E2E-003: Autenticación con usuario bloqueado.
E2E-004: Eliminación de producto del carrito.
E2E-005.1: Validación de nombre obligatorio.
E2E-005.2: Validación de apellido obligatorio.
E2E-005.3: Validación de código postal obligatorio.
E2E-006: Cancelación del proceso de compra.

9. COBERTURA DE AUTOMATIZACIÓN API
------------------------------------------------------------

API:
https://petstore.swagger.io/v2

API-001: Crear usuario.
API-002: Consultar usuario creado.
API-003: Actualizar usuario.
API-004: Consultar usuario actualizado.
API-005: Eliminar usuario.
API-006: Verificar eliminación del usuario.
API-007: Consultar usuario inexistente.
API-008: Eliminar usuario inexistente.
API-009: Validar contrato JSON mediante AJV.

Los escenarios API-001 a API-006 se ejecutan dentro de una
única prueba automatizada del ciclo de vida del usuario.

10. REPORTES Y EVIDENCIAS
------------------------------------------------------------

Reporte HTML:

cypress/reports/index.html

Capturas de pantalla:

cypress/screenshots/

Videos de ejecución:

cypress/videos/

Evidencias de solicitudes y respuestas API:

cypress/evidence/api/

Evidencias de seguridad:

cypress/evidence/security/

Matriz de trazabilidad:

docs/traceability-matrix.md

Los reportes se regeneran durante las ejecuciones.
Para obtener el reporte consolidado, ejecutar test:all.

11. INTEGRACIÓN CONTINUA
------------------------------------------------------------

El proyecto incorpora un pipeline de GitHub Actions que
permite ejecutar automáticamente las pruebas ante cambios
en las ramas configuradas y solicitudes de integración.

El pipeline incluye:

- Descarga del código fuente.
- Configuración de Node.js.
- Instalación reproducible de dependencias.
- Verificación de Cypress.
- Quality Gate de seguridad.
- Ejecución de pruebas E2E y API.
- Publicación de reportes y evidencias.

Los artefactos generados se encuentran disponibles en la
sección Actions de GitHub durante 15 días.

Nombre del artefacto:

qa-automation-evidence

12. RESULTADOS DE EJECUCIÓN
------------------------------------------------------------

Fecha: 14/12/2026

Escenarios funcionales identificados: 17
Pruebas ejecutables en Cypress:      12
Pruebas E2E:                         8
Pruebas API:                         4
Pruebas aprobadas:                  12
Pruebas fallidas:                    0
Pruebas omitidas:                    0
Tasa de aprobación:               100%

Ejecución local (Windows):          27 segundos.
Ejecución remota (Linux):           16 segundos.
Duración total del pipeline:        1 minuto y 23 segundos.

Vulnerabilidades reportadas por npm audit local: 0.

Estado del pipeline: SUCCESS.

Evidencia de integración continua:

https://github.com/vzambrano24/qa-automation-e2e-api/actions/runs/49423081535

13. MEJORAS INCORPORADAS EN LA VERSIÓN 2.0
------------------------------------------------------------

- Ampliación de 2 a 12 pruebas ejecutables.
- Incorporación de escenarios negativos de autenticación.
- Validaciones de gestión del carrito.
- Validaciones parametrizadas de campos obligatorios.
- Cancelación del proceso de compra.
- Validaciones negativas de servicios REST.
- Validación de contratos mediante JSON Schema y AJV.
- Remediación de vulnerabilidades de dependencias.
- Configuración de integración continua.
- Quality Gate de seguridad.
- Publicación automática de evidencias.
- Matriz de trazabilidad basada en riesgos.

14. RIESGOS Y LIMITACIONES
------------------------------------------------------------

Las pruebas utilizan aplicaciones públicas externas, por
lo que su disponibilidad, comportamiento y estabilidad
pueden afectar los resultados de ejecución.

Swagger Petstore utiliza infraestructura compartida.
Se recomienda utilizar datos dinámicos y evitar información
personal o credenciales reales.

La cobertura corresponde a los escenarios definidos para
esta evaluación y no representa una certificación completa
de las aplicaciones.

15. AUTORÍA
------------------------------------------------------------

Victoria Zambrano

Repositorio:
https://github.com/vzambrano24/qa-automation-e2e-api

============================================================