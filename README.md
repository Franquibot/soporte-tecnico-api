# API de Soporte Técnico

API RESTful desarrollada con **Java 17** y **Spring Boot 3** para registrar, consultar, actualizar y eliminar solicitudes de soporte técnico.

El almacenamiento se realiza **en memoria** (colecciones `Map` / `List`), sin conexión a base de datos, tal como indica el enunciado.

## Requisitos

- JDK 17 o superior
- Maven 3.9+ (o usar el Maven Wrapper incluido: `mvnw` / `mvnw.cmd`)

## Estructura del proyecto

```
soporte-api/
├── src/main/java/com/empresa/soporte/
│   ├── controller/     # Endpoints REST
│   ├── service/        # Interfaces de lógica de negocio
│   │   └── impl/       # Implementaciones (almacenamiento en memoria)
│   ├── model/          # Entidades: Cliente, Tecnico, Solicitud
│   ├── exception/      # Excepciones y @ControllerAdvice
│   └── config/         # Configuración de Swagger/OpenAPI
├── src/main/resources/
│   └── application.properties
├── postman/            # Colección de pruebas Postman
├── pom.xml
└── README.md
```

## Cómo ejecutar

```bash
# Desde la carpeta soporte-api
./mvnw spring-boot:run
# En Windows:
mvnw.cmd spring-boot:run
```

Si ya tienes Maven instalado:

```bash
mvn spring-boot:run
```

La API quedará disponible en: `http://localhost:8080`

## Documentación Swagger

- UI: [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html)
- OpenAPI JSON: [http://localhost:8080/api-docs](http://localhost:8080/api-docs)

## Endpoints principales

### Solicitudes (`/api/solicitudes`)

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/solicitudes` | Listar todas |
| GET | `/api/solicitudes/{id}` | Obtener por ID |
| POST | `/api/solicitudes` | Crear |
| PUT | `/api/solicitudes/{id}` | Actualizar |
| DELETE | `/api/solicitudes/{id}` | Eliminar |

### Clientes (`/api/clientes`) y Técnicos (`/api/tecnicos`)

Mismo patrón CRUD (`GET`, `GET/{id}`, `POST`, `PUT/{id}`, `DELETE/{id}`).

## Ejemplo de creación de solicitud

```http
POST http://localhost:8080/api/solicitudes
Content-Type: application/json

{
  "titulo": "Impresora no responde",
  "descripcion": "La impresora de la oficina 3 no imprime desde ayer.",
  "prioridad": "MEDIA",
  "clienteId": 1,
  "tecnicoId": 1
}
```

Valores válidos de `prioridad`: `BAJA`, `MEDIA`, `ALTA`, `CRITICA`  
Valores válidos de `estado`: `ABIERTA`, `EN_PROCESO`, `RESUELTA`, `CERRADA`, `CANCELADA`

## Datos de ejemplo al iniciar

Al arrancar la aplicación se cargan:

- 1 cliente (id = 1)
- 1 técnico (id = 1)
- 1 solicitud de ejemplo (id = 1)

## Pruebas con Postman

1. Abre Postman → Import → selecciona `postman/Soporte_API.postman_collection.json`
2. Ejecuta la colección con la API en marcha (`localhost:8080`)

## Tecnologías

- Spring Boot Web
- Spring Validation (`@Valid`, `@NotBlank`, `@NotNull`, etc.)
- Manejo centralizado de errores (`@RestControllerAdvice`)
- SpringDoc OpenAPI (Swagger UI)

## Informe técnico (formato ZEGEL / APA)

- PDF: [`INFORME_TECNICO.pdf`](INFORME_TECNICO.pdf)
- Base Markdown: [`INFORME_TECNICO.md`](INFORME_TECNICO.md)
- HTML fuente: [`docs/INFORME_TECNICO.html`](docs/INFORME_TECNICO.html)
- Capturas de pruebas: [`docs/capturas/`](docs/capturas/)
- Regenerar PDF: `node docs/generar-informe-zegel.mjs`

## Repositorio

Código fuente público: [https://github.com/Franquibot/soporte-tecnico-api](https://github.com/Franquibot/soporte-tecnico-api)

## Autor

Desarrollo individual (Eduardo) — curso *Desarrollo de componente del negocio*.
