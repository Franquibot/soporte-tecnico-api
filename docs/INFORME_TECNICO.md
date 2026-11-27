# Informe técnico

## API REST de solicitudes de soporte técnico

Asignatura: Desarrollo backend
Fecha: 27 de noviembre de 2026
Integrante que publica: Eduardo
Repositorio: https://github.com/Franquibot/soporte-tecnico-api

El trabajo está repartido en tres roles, que es la modalidad grupal pedida. En esta carátula figura Eduardo porque es la identidad disponible en el equipo y en la cuenta que publica el repositorio.

El PDF listo para EVA está en [INFORME_TECNICO.pdf](INFORME_TECNICO.pdf).

## 1. Descripción del proyecto

Una empresa de servicios tecnológicos recibía las solicitudes de soporte en papel y en correos sueltos. Esa forma de trabajo perdía datos y retrasaba la atención.

La solución es una API REST con Java 17 y Spring Boot. Permite registrar, consultar, actualizar y eliminar solicitudes, clientes y técnicos. No usa base de datos: mientras la aplicación está en ejecución, los datos viven en mapas en memoria. Al detenerla, la información se descarta y el siguiente arranque vuelve a cargar los ejemplos.

## 2. Objetivo

Construir una API por capas con el ciclo completo de una solicitud de soporte, validación de entrada, errores centralizados y documentación de los endpoints.

## 3. Tecnologías

- Java 17 y Spring Boot 3.5.16, con Web y Validation.
- Maven Wrapper, para ejecutar sin instalar Maven.
- springdoc-openapi 2.8.16 (Swagger UI).
- Colección de Postman, ejecutada con Newman. Postman de escritorio no estaba instalado; Newman es el ejecutor oficial de colecciones de Postman y corrió las 21 pruebas.
- Almacenamiento en `ConcurrentHashMap` y `AtomicLong`.

## 4. Estructura del código

Paquete base `com.empresa.soporte`. La petición entra por el controlador, la regla vive en el servicio y el modelo representa los datos.

| Paquete | Responsabilidad |
| --- | --- |
| `model` | Cliente, Tecnico, Solicitud, Prioridad y EstadoSolicitud |
| `dto` | Cuerpos de entrada con validación y el formato de error |
| `service` | Interfaces, implementaciones, mapas en memoria y datos de ejemplo |
| `controller` | Endpoints REST y `@Valid` |
| `exception` | Excepciones de negocio y `@ControllerAdvice` |

Los paquetes `dto` y `exception` sostienen la validación y el manejo centralizado de errores. El cliente de la API no envía el id ni las fechas: los asigna el servicio.

## 5. Modelo, almacenamiento y reglas

**Cliente:** id, nombre, correo, teléfono y empresa. **Técnico:** id, nombre, correo y especialidad. **Solicitud:** id, título, descripción, prioridad (`BAJA`, `MEDIA`, `ALTA`), estado (`ABIERTA`, `EN_PROCESO`, `RESUELTA`, `CERRADA`), `clienteId`, `tecnicoId`, fecha de creación y fecha de actualización.

Cada servicio guarda sus objetos en un `ConcurrentHashMap`. El id sale de un `AtomicLong`. Así se busca, reemplaza y borra por id sin recorrer toda la colección.

- Una solicitud nueva siempre nace `ABIERTA`.
- No se guarda una solicitud si el cliente o el técnico indicado no existe.
- No se elimina un cliente ni un técnico con solicitudes `ABIERTA` o `EN_PROCESO`.

## 6. Endpoints

| Método | Ruta |
| --- | --- |
| GET, POST, PUT, DELETE | `/api/clientes` y `/api/clientes/{id}` |
| GET, POST, PUT, DELETE | `/api/tecnicos` y `/api/tecnicos/{id}` |
| GET, POST, PUT, DELETE | `/api/solicitudes` y `/api/solicitudes/{id}` |

El listado de solicitudes acepta `estado`, `prioridad` y `clienteId`. Un alta responde 201, una actualización 200 y una eliminación correcta 204.

## 7. Validación y errores

Los DTO usan `@NotBlank`, `@NotNull`, `@Email` y `@Size`. `ManejadorExcepciones` lleva `@ControllerAdvice` y responde siempre el mismo JSON: momento, código, mensaje y ruta. La validación agrega el mapa `errores`.

| Situación | HTTP |
| --- | --- |
| Dato inválido o filtro no permitido | 400 |
| Id que no existe | 404 |
| Cliente o técnico inexistente al guardar, o baja bloqueada | 409 |
| Fallo no previsto | 500, sin traza |

## 8. Roles del equipo

| Rol | Responsabilidad |
| --- | --- |
| Modelos y validación | Entidades, enums, DTO y anotaciones `@NotBlank`, `@Email`, `@NotNull` y `@Size` |
| Servicios | Interfaces, mapas en memoria, datos de ejemplo y reglas de negocio |
| API, pruebas y documentación | Controladores, `@ControllerAdvice`, Swagger, colección de Postman, README e informe |

## 9. Pruebas

Se ejecutó `postman/Soporte-Tecnico.postman_collection.json` con Newman contra `http://localhost:8080`. Resultado: 21 peticiones, 21 aserciones, 0 fallos. El reporte completo está en [newman/reporte.html](newman/reporte.html).

![Resumen de la colección](capturas/00-resumen.png)

### 9.1 Listar solicitudes

GET `/api/solicitudes`. Respuesta 200 con las tres solicitudes de ejemplo.

![Listado de solicitudes](capturas/01-listar-solicitudes.png)

### 9.2 Consultar una solicitud

GET `/api/solicitudes/1`. Respuesta 200, estado `ABIERTA`.

![Consulta de la solicitud 1](capturas/02-consultar-solicitud.png)

### 9.3 Filtrar por estado

GET `/api/solicitudes?estado=ABIERTA`.

![Filtro de solicitudes abiertas](capturas/03-filtrar-abiertas.png)

### 9.4 Registrar una solicitud

POST `/api/solicitudes`. Respuesta 201 y el servicio deja el estado en `ABIERTA`.

![Alta de solicitud](capturas/04-registrar-solicitud.png)

### 9.5 Actualizar una solicitud

PUT `/api/solicitudes/1`. Pasa a `EN_PROCESO` y queda asignada al técnico 2.

![Actualización de solicitud](capturas/05-actualizar-solicitud.png)

### 9.6 Eliminar una solicitud

DELETE de la solicitud creada en el alta. Respuesta 204.

![Eliminación de solicitud](capturas/06-eliminar-solicitud.png)

### 9.7 Validación

POST `/api/clientes` con datos vacíos y un correo inválido. Respuesta 400.

![Error 400 de validación](capturas/07-validacion-400.png)

### 9.8 Recurso no encontrado

GET `/api/solicitudes/9999`. Respuesta 404.

![Error 404](capturas/08-no-encontrado-404.png)

### 9.9 Conflictos de negocio

DELETE `/api/clientes/1`. Respuesta 409.

![Error 409 al eliminar cliente](capturas/09-conflicto-eliminar-409.png)

POST `/api/solicitudes` con un cliente que no existe. Respuesta 409.

![Error 409 por cliente inexistente](capturas/10-conflicto-cliente-409.png)

### 9.10 Swagger UI

`http://localhost:8080/swagger-ui.html`

![Swagger UI](capturas/11-swagger.png)

## 10. Repositorio

https://github.com/Franquibot/soporte-tecnico-api

El repositorio es público, así que el docente puede leer el código, el README, la colección de Postman y este informe.

## 11. Conclusiones

La API cubre el alta, la consulta, la actualización y la eliminación de solicitudes de soporte, y también de los clientes y técnicos necesarios para atenderlas. El controlador traduce HTTP y el servicio decide si la operación es válida. Los mapas en memoria cumplen el alcance sin configurar una base de datos. Las validaciones y el `@ControllerAdvice` unifican los errores, y Swagger más la colección de Postman dejan el contrato listo para probarlo.

## 12. Cómo ejecutar

Hace falta Java 17. Desde la carpeta del proyecto:

```text
.\mvnw.cmd spring-boot:run
```

Luego abrir `http://localhost:8080/swagger-ui.html` o importar `postman/Soporte-Tecnico.postman_collection.json`.
