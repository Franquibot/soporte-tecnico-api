# Pruebas funcionales (equivalente Postman)

Fecha: 2026-12-12  
Base URL: `http://localhost:8080`  
Colección importable: `postman/Soporte_API.postman_collection.json`

## Resultados

| # | Prueba | Método | Ruta | Esperado | Obtenido | Estado |
|---|--------|--------|------|----------|----------|--------|
| 1 | Listar clientes | GET | `/api/clientes` | 200 | 200 | OK |
| 2 | Listar técnicos | GET | `/api/tecnicos` | 200 | 200 | OK |
| 3 | Listar solicitudes | GET | `/api/solicitudes` | 200 | 200 | OK |
| 4 | Obtener solicitud | GET | `/api/solicitudes/1` | 200 | 200 | OK |
| 5 | Crear cliente | POST | `/api/clientes` | 201 | 201 | OK |
| 6 | Crear técnico | POST | `/api/tecnicos` | 201 | 201 | OK |
| 7 | Crear solicitud | POST | `/api/solicitudes` | 201 | 201 | OK |
| 8 | Actualizar solicitud | PUT | `/api/solicitudes/1` | 200 | 200 | OK |
| 9 | Validación datos inválidos | POST | `/api/solicitudes` | 400 | 400 | OK |
| 10 | Recurso no encontrado | GET | `/api/solicitudes/999` | 404 | 404 | OK |
| 11 | Eliminar solicitud | DELETE | `/api/solicitudes/{id}` | 204 | 204 | OK |
| 12 | Swagger UI | GET | `/swagger-ui.html` | 200 | 200 | OK |

**Resultado global: 12/12 OK**

## Cómo reproducir en Postman

1. Ejecutar la API: `mvnw.cmd spring-boot:run`
2. Importar `postman/Soporte_API.postman_collection.json`
3. Ejecutar la colección (variable `baseUrl` = `http://localhost:8080`)
4. Capturar pantallas de cada request para el informe PDF

## Swagger

Documentación interactiva: http://localhost:8080/swagger-ui.html
