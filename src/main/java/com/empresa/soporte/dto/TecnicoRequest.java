package com.empresa.soporte.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

@Schema(description = "Datos para registrar o actualizar un técnico")
public record TecnicoRequest(
        @Schema(example = "Carla Ruiz")
        @NotBlank(message = "El nombre es obligatorio")
        @Size(min = 2, max = 100, message = "El nombre debe tener entre 2 y 100 caracteres")
        String nombre,

        @Schema(example = "carla.ruiz@empresa.com")
        @NotBlank(message = "El correo es obligatorio")
        @Email(message = "El correo no tiene un formato válido")
        @Size(max = 120, message = "El correo no puede superar 120 caracteres")
        String correo,

        @Schema(example = "Redes")
        @NotBlank(message = "La especialidad es obligatoria")
        @Size(min = 2, max = 80, message = "La especialidad debe tener entre 2 y 80 caracteres")
        String especialidad
) {
}
