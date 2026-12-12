# Informe técnico — API de Soporte Técnico

> Este documento sirve de base para el PDF que se sube a EVA. Completa tu nombre, capturas de Postman y el enlace del repositorio.

## 1. Descripción del proyecto

Se desarrolló una API RESTful con **Java 17** y **Spring Boot** para gestionar solicitudes de soporte técnico de una empresa de servicios. El objetivo es reemplazar el registro en papel y correos desordenados por un sistema centralizado que permita **crear, consultar, actualizar y eliminar** solicitudes de forma eficiente.

El almacenamiento es **en memoria** (estructuras `ConcurrentHashMap` / `List`), sin base de datos, conforme al alcance del enunciado. Los datos se pierden al detener la aplicación.

## 2. Enlace del repositorio

- URL del repositorio: https://github.com/Franquibot/soporte-tecnico-api
- Acceso de lectura habilitado para el docente: Sí (repositorio público)

## 3. Estructura general del código

| Paquete | Responsabilidad |
|---------|-----------------|
| `controller` | Expone los endpoints REST (GET, POST, PUT, DELETE) |
| `service` / `service.impl` | Lógica de negocio e interfaces |
| `model` | Clases `Cliente`, `Tecnico`, `Solicitud` y enums |
| `exception` | Excepciones de negocio y `@RestControllerAdvice` |
| `config` | Configuración de Swagger / OpenAPI |

### Capas aplicadas

1. **Controller** → recibe la petición HTTP y valida el body con `@Valid`.
2. **Service** → aplica reglas de negocio (existencia de cliente/técnico, estados no editables, etc.).
3. **Model** → representa los datos tipados en Java.

### Validaciones

Se usan anotaciones como `@NotBlank`, `@NotNull`, `@Email`, `@Size`. Los errores se devuelven de forma uniforme mediante `GlobalExceptionHandler`.

### Documentación

Swagger UI disponible en `http://localhost:8080/swagger-ui.html`.

## 4. Pruebas funcionales con Postman

Importar la colección `postman/Soporte_API.postman_collection.json` y ejecutar, como mínimo:

1. GET listar solicitudes  
2. POST crear solicitud  
3. PUT actualizar solicitud  
4. DELETE eliminar solicitud  
5. POST con datos inválidos (validación)  
6. GET con ID inexistente (404)

**Capturas:** (pegar aquí las capturas de pantalla de Postman)

- [ ] Captura GET  
- [ ] Captura POST  
- [ ] Captura PUT  
- [ ] Captura DELETE  
- [ ] Captura error de validación  
- [ ] Captura 404  

## 5. Roles del equipo

| Integrante | Rol / aportes |
|------------|---------------|
| *(Tu nombre)* | Análisis, modelado, implementación completa (controllers, services, models), validaciones, manejo de errores, documentación Swagger, colección Postman, README e informe |

> Nota: el enunciado contempla modalidad grupal de 3 integrantes. En este entregable el desarrollo fue realizado por un único integrante, asumiendo todas las responsabilidades del ciclo de desarrollo.

## 6. Cómo instalar y ejecutar

Ver el archivo `README.md` del repositorio.
