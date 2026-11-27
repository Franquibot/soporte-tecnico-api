package com.empresa.soporte;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.info.Info;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
@OpenAPIDefinition(info = @Info(
        title = "API de solicitudes de soporte técnico",
        version = "1.0.0",
        description = "Registra, consulta, actualiza y elimina clientes, técnicos y solicitudes de soporte. "
                + "Los datos se guardan en memoria y se pierden al detener la aplicación."
))
public class SoporteTecnicoApplication {

    public static void main(String[] args) {
        SpringApplication.run(SoporteTecnicoApplication.class, args);
    }
}
