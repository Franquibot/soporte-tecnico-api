# Informe técnico — API de Gestión de Solicitudes de Soporte Técnico

PDF: `INFORME_TECNICO.pdf`  
Autor: Eduardo Gonzales · ln74138755@zegel.pe  
Curso: Desarrollo de componente del negocio · ZEGEL

## 1. Descripción del proyecto

API RESTful con Java 17 y Spring Boot para registrar, consultar, actualizar y eliminar solicitudes de soporte técnico. Almacenamiento en memoria (`ConcurrentHashMap` / `List`), validaciones, manejo centralizado de errores y documentación Swagger.

## 2. Enlace del repositorio

https://github.com/Franquibot/soporte-tecnico-api  
Repositorio público con acceso de lectura para el docente.

## 3. Estructura general del código

| Paquete | Responsabilidad |
|---------|-----------------|
| `controller` | Endpoints REST (GET, POST, PUT, DELETE) |
| `service` / `service.impl` | Lógica de negocio; almacenamiento en memoria |
| `model` | Cliente, Tecnico, Solicitud y enums |
| `exception` | Excepciones y `@RestControllerAdvice` |
| `config` | Swagger / OpenAPI |

Endpoints: `/api/solicitudes`, `/api/clientes`, `/api/tecnicos`.

## 4. Roles del equipo

| Integrante | Rol / aportes |
|------------|---------------|
| Eduardo Gonzales | Modelado, controllers, services, models, validaciones, errores, Swagger, Postman, README e informe |

## 5. Pruebas funcionales con Postman

Capturas en `docs/capturas/` y en el PDF.

| Prueba | Resultado |
|--------|-----------|
| GET listar | 200 |
| POST crear | 201 |
| PUT actualizar | 200 |
| Validación | 400 |
| No encontrado | 404 |
| DELETE | 204 |
