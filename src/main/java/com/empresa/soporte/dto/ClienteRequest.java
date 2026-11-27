package com.empresa.soporte.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

@Schema(description = "Datos para registrar o actualizar un cliente")
public record ClienteRequest(
        @Schema(example = "Ana Pérez")
        @NotBlank(message = "El nombre es obligatorio")
        @Size(min = 2, max = 100, message = "El nombre debe tener entre 2 y 100 caracteres")
        String nombre,

        @Schema(example = "ana.perez@correo.com")
        @NotBlank(message = "El correo es obligatorio")
        @Email(message = "El correo no tiene un formato válido")
        @Size(max = 120, message = "El correo no puede superar 120 caracteres")
        String correo,

        @Schema(example = "999111222")
        @NotBlank(message = "El teléfono es obligatorio")
        @Size(min = 6, max = 20, message = "El teléfono debe tener entre 6 y 20 caracteres")
        String telefono,

        @Schema(example = "TechAndes")
        @NotBlank(message = "La empresa es obligatoria")
        @Size(min = 2, max = 100, message = "La empresa debe tener entre 2 y 100 caracteres")
        String empresa
) {
}
