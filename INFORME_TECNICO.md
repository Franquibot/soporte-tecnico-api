# Informe técnico — API de Gestión de Solicitudes de Soporte Técnico

> PDF para EVA: `INFORME_TECNICO.pdf` (copia en Escritorio: `INFORME_TECNICO_Soporte_API.pdf`).  
> Formato alineado a sustentación ZEGEL / APA 7.ª ed.  
> Regenerar: `node docs/generar-informe-zegel.mjs` (API en marcha recomendada solo si se retoman capturas).

---

**ZEGEL** — Escuela de Negocios y Emprendimiento  
Programa de estudios de Computación e Informática  
**Curso:** Desarrollo de componente del negocio  
**Autor:** Eduardo Gonzales · ln74138755@zegel.pe  
**Modalidad:** Individual  
Lima, Perú — 12 de diciembre de 2026

## Resumen

API RESTful con Java 17 y Spring Boot 3 para registrar, consultar, actualizar y eliminar solicitudes de soporte técnico. Almacenamiento en memoria (`Map` / `List`), arquitectura por capas, validaciones Jakarta, `@RestControllerAdvice`, Swagger y pruebas Postman.

**Palabras clave:** API REST, Spring Boot, soporte técnico, CRUD, validación, ControllerAdvice, Swagger, Postman.

## 1. Introducción

Una empresa de servicios tecnológicos registraba incidencias en papel o correos desordenados. Se desarrolló una API centralizada para gestionar tickets de forma eficiente, tipada y documentada.

## 2. Planteamiento del problema

- Sin trazabilidad ni consistencia de datos.
- Sin canal único para crear/consultar tickets.
- Asignación de técnicos informal.
- Errores de captura no detectados de forma sistemática.

## 3. Objetivos

**General:** Desarrollar una API RESTful con Java/Spring Boot para gestionar soporte técnico con capas, validación y documentación.

**Específicos:** modelar clases; paquetes controller/service/model; CRUD; `@Valid`; `@ControllerAdvice`; Swagger + Postman; publicar en GitHub con README.

## 4. Metodología y arquitectura

Controller (`@Valid`) → Service (reglas + memoria) → Model. Paquetes transversales: `exception`, `config`.

## 5. Modelado de clases

`Cliente`, `Tecnico`, `Solicitud`, enums `Prioridad` y `EstadoSolicitud`. Persistencia simulada con `ConcurrentHashMap` y `AtomicLong`.

## 6. Diseño de la API REST

CRUD en `/api/solicitudes`, `/api/clientes`, `/api/tecnicos`. Swagger: `http://localhost:8080/swagger-ui.html`.

## 7. Implementación

Java 17, Spring Boot 3.2, Validation, SpringDoc, Maven Wrapper.  
Repo: https://github.com/Franquibot/soporte-tecnico-api

```text
.\\mvnw.cmd spring-boot:run
```

## 8. Pruebas funcionales

Ver capturas en `docs/capturas/` y PDF. Resultados: GET 200, POST 201, PUT 200, validación 400, 404, DELETE 204, Swagger 200.

## 9. Resultados

Cumple rúbrica: CRUD, memoria, capas, validaciones, errores centralizados, Swagger, Postman, GitHub + README.

## 10. Roles del equipo

| Integrante | Rol / aportes |
|------------|---------------|
| Eduardo Gonzales | Análisis, modelado, implementación completa, validaciones, errores, Swagger, Postman, README e informe |

Modalidad individual (el enunciado contempla grupo de 3; este entregable lo asume un solo integrante).

## 11. Conclusiones

La API ordena el registro de incidencias con contrato HTTP claro. Futuro: JPA, JWT, paginación y despliegue cloud.

## Referencias

American Psychological Association. (2020). *Publication manual of the American Psychological Association* (7.ª ed.).  
Oracle. (2021). *Java SE 17 documentation*.  
Spring Team. (2024). *Spring Boot reference documentation*.  
SpringDoc. (2024). *OpenAPI 3 library for Spring Boot*.  
Zegel. (2023). *Identidad institucional*. https://www.zegel.edu.pe/

## Anexos

**A.** GitHub, README, Postman, capturas, Swagger.  
**B.** Evidencia por paso de rúbrica (modelado → informe PDF).
