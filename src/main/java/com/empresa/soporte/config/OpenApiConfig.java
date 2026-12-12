package com.empresa.soporte.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI soporteOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("API de Soporte Técnico")
                        .description("API RESTful para registrar, consultar, actualizar y eliminar "
                                + "solicitudes de soporte técnico. Almacenamiento en memoria (sin base de datos).")
                        .version("1.0.0")
                        .contact(new Contact()
                                .name("Equipo de desarrollo")
                                .email("soporte-dev@empresa.com")));
    }
}
