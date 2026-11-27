# API de solicitudes de soporte técnico

API REST hecha con Java 17 y Spring Boot para registrar, consultar, actualizar y eliminar solicitudes de soporte. También administra los clientes que las reportan y los técnicos que las atienden.

Los datos viven en memoria (`ConcurrentHashMap`). No hay base de datos: al detener la aplicación la información se borra y, al volver a iniciarla, se cargan otra vez los datos de ejemplo.

## Requisitos

- Java 17
- Conexión a internet la primera vez, para descargar Maven y las dependencias

No hace falta instalar Maven. El proyecto incluye Maven Wrapper (`mvnw.cmd`).

Comprueba Java con:

```text
java -version
```

## Ejecutar

Desde la carpeta del proyecto:

```text
.\mvnw.cmd spring-boot:run
```

La primera ejecución tarda más porque descarga Maven y las librerías. Cuando el arranque termina, la API queda en:

```text
http://localhost:8080
```

Para detenerla, pulsa `Ctrl+C` en esa terminal.

## Documentación Swagger

Con la aplicación en marcha abre:

```text
http://localhost:8080/swagger-ui.html
```

La especificación OpenAPI está en `http://localhost:8080/v3/api-docs`.

## Datos de ejemplo

Al iniciar se cargan estos registros:

| Id | Recurso | Datos |
| --- | --- | --- |
| 1 | Cliente | Ana Pérez, ana.perez@correo.com, TechAndes |
| 2 | Cliente | Luis Gómez, luis.gomez@correo.com, NovaSoft |
| 1 | Técnico | Carla Ruiz, especialidad Redes |
| 2 | Técnico | Marco Díaz, especialidad Software |
| 1 | Solicitud | Sin internet en la oficina. Prioridad ALTA, estado ABIERTA, cliente 1, sin técnico |
| 2 | Solicitud | Error al iniciar el sistema de ventas. Prioridad MEDIA, estado EN_PROCESO, cliente 2, técnico 1 |
| 3 | Solicitud | Actualización del antivirus. Prioridad BAJA, estado RESUELTA, cliente 1, técnico 2 |

Ana Pérez (cliente 1) y Carla Ruiz (técnico 1) no se pueden eliminar mientras tengan solicitudes abiertas o en proceso. La API responde **409**.

## Endpoints

Todos responden JSON. Los valores de `prioridad` son `BAJA`, `MEDIA` y `ALTA`. Los de `estado` son `ABIERTA`, `EN_PROCESO`, `RESUELTA` y `CERRADA`.

| Método | Ruta | Descripción |
| --- | --- | --- |
| GET | `/api/clientes` | Lista los clientes |
| GET | `/api/clientes/{id}` | Consulta un cliente |
| POST | `/api/clientes` | Registra un cliente |
| PUT | `/api/clientes/{id}` | Actualiza un cliente |
| DELETE | `/api/clientes/{id}` | Elimina un cliente |
| GET | `/api/tecnicos` | Lista los técnicos |
| GET | `/api/tecnicos/{id}` | Consulta un técnico |
| POST | `/api/tecnicos` | Registra un técnico |
| PUT | `/api/tecnicos/{id}` | Actualiza un técnico |
| DELETE | `/api/tecnicos/{id}` | Elimina un técnico |
| GET | `/api/solicitudes` | Lista las solicitudes. Filtros opcionales: `estado`, `prioridad`, `clienteId` |
| GET | `/api/solicitudes/{id}` | Consulta una solicitud |
| POST | `/api/solicitudes` | Registra una solicitud. El estado inicial siempre es `ABIERTA` |
| PUT | `/api/solicitudes/{id}` | Actualiza una solicitud, incluida la asignación y el estado |
| DELETE | `/api/solicitudes/{id}` | Elimina una solicitud |

Ejemplo para registrar una solicitud:

```json
{
  "titulo": "Impresora no responde",
  "descripcion": "La impresora del área de contabilidad no imprime desde esta mañana.",
  "prioridad": "MEDIA",
  "clienteId": 2
}
```

`tecnicoId` y `estado` son opcionales. En el alta, un `estado` enviado por el cliente se ignora.

## Respuestas de error

| Código | Cuándo |
| --- | --- |
| 400 | Faltan datos, el formato es inválido o un filtro no corresponde a un valor permitido |
| 404 | El id consultado, actualizado o eliminado no existe |
| 409 | La solicitud apunta a un cliente o técnico inexistente, o se intenta borrar un cliente o técnico con solicitudes abiertas o en proceso |
| 500 | Error interno. La respuesta no incluye el detalle técnico |

## Probar con Postman

1. Arranca la API.
2. En Postman elige **Import** y selecciona `postman/Soporte-Tecnico.postman_collection.json`.
3. Abre la colección y ejecútala con **Run** (Collection Runner), en el orden en que aparecen las carpetas.

La colección cubre el alta, la consulta, la actualización, el borrado y los errores 400, 404 y 409. Las peticiones de limpieza usan el id que guardan las peticiones de alta, así que deben correr después de esas.

## Estructura

```text
soporte-tecnico-api/
├── pom.xml
├── mvnw.cmd
├── README.md
├── docs/INFORME_TECNICO.md
├── postman/Soporte-Tecnico.postman_collection.json
└── src/main/java/com/empresa/soporte/
    ├── SoporteTecnicoApplication.java
    ├── controller/
    ├── service/
    ├── model/
    ├── dto/
    └── exception/
```

- `model`: cliente, técnico, solicitud y los enums de prioridad y estado.
- `dto`: cuerpos de entrada con las validaciones, y el formato de error.
- `service`: interfaces y clases que guardan los datos en un mapa en memoria.
- `controller`: endpoints REST.
- `exception`: excepciones de negocio y el `@ControllerAdvice` que las convierte en HTTP.

El informe técnico está en [docs/INFORME_TECNICO.md](docs/INFORME_TECNICO.md) y el PDF para EVA en [docs/INFORME_TECNICO.pdf](docs/INFORME_TECNICO.pdf).

Repositorio público: https://github.com/Franquibot/soporte-tecnico-api
