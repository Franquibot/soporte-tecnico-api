# Informe técnico — API de Soporte Técnico

> Versión PDF lista para EVA: `INFORME_TECNICO.pdf` (también en el Escritorio como `INFORME_TECNICO_Soporte_API.pdf`).  
> HTML con capturas embebidas: `docs/INFORME_TECNICO.html`.

## 1. Descripción del proyecto

Se desarrolló una API RESTful con **Java 17** y **Spring Boot 3** para gestionar solicitudes de soporte técnico de una empresa de servicios. El objetivo es reemplazar el registro en papel y correos desordenados por un sistema centralizado que permita **crear, consultar, actualizar y eliminar** solicitudes de forma eficiente.

El almacenamiento es **en memoria** (estructuras `ConcurrentHashMap` / `List`), sin base de datos, conforme al alcance del enunciado. Los datos se pierden al detener la aplicación.

### Objetivos cumplidos

- CRUD completo de Solicitudes, Clientes y Técnicos.
- Arquitectura por capas (`controller`, `service`, `model`).
- Validaciones con anotaciones (`@Valid`, `@NotBlank`, `@NotNull`, `@Email`, `@Size`).
- Manejo centralizado de errores (`@RestControllerAdvice`).
- Documentación Swagger/OpenAPI y colección Postman.

## 2. Enlace del repositorio

- URL: https://github.com/Franquibot/soporte-tecnico-api
- Acceso de lectura para el docente: **Sí** (repositorio público)

## 3. Estructura general del código

| Paquete | Responsabilidad |
|---------|-----------------|
| `controller` | Expone los endpoints REST (GET, POST, PUT, DELETE) |
| `service` / `service.impl` | Lógica de negocio e interfaces; almacenamiento en memoria |
| `model` | Clases `Cliente`, `Tecnico`, `Solicitud` y enums |
| `exception` | Excepciones de negocio y `@RestControllerAdvice` |
| `config` | Configuración de Swagger / OpenAPI |

### Capas aplicadas

1. **Controller** → recibe la petición HTTP y valida el body con `@Valid`.
2. **Service** → aplica reglas de negocio (existencia de cliente/técnico, estados no editables, etc.).
3. **Model** → representa los datos tipados en Java.

### Endpoints principales

- `/api/solicitudes` — CRUD de tickets de soporte
- `/api/clientes` — CRUD de clientes
- `/api/tecnicos` — CRUD de técnicos
- `/swagger-ui.html` — documentación interactiva

## 4. Pruebas funcionales con Postman

Colección: `postman/Soporte_API.postman_collection.json`  
Evidencias generadas: `docs/evidencias-postman.html` y capturas en `docs/capturas/`

| # | Prueba | Resultado |
|---|--------|-----------|
| 1 | GET listar solicitudes | 200 OK |
| 2 | POST crear solicitud | 201 Created |
| 3 | PUT actualizar solicitud | 200 OK |
| 4 | POST datos inválidos | 400 Bad Request |
| 5 | GET ID inexistente | 404 Not Found |
| 6 | DELETE eliminar solicitud | 204 No Content |
| 7 | Swagger UI | 200 OK |

Las capturas están incluidas en el PDF (`INFORME_TECNICO.pdf`).

## 5. Roles del equipo

Aunque el enunciado contempla modalidad grupal de 3 integrantes, este entregable fue desarrollado por **un único integrante**, quien asumió todas las responsabilidades del ciclo de desarrollo.

| Integrante | Rol / aportes |
|------------|---------------|
| Eduardo | Análisis, modelado, implementación completa (controllers, services, models), validaciones, manejo de errores, documentación Swagger, colección Postman, README e informe técnico |

## 6. Cómo instalar y ejecutar

Ver el archivo `README.md` del repositorio.

```bash
mvnw.cmd spring-boot:run
```

- API: http://localhost:8080  
- Swagger: http://localhost:8080/swagger-ui.html  
