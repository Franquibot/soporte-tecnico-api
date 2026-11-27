package com.empresa.soporte.dto;

import com.empresa.soporte.model.EstadoSolicitud;
import com.empresa.soporte.model.Prioridad;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

@Schema(description = "Datos para registrar o actualizar una solicitud de soporte")
public record SolicitudRequest(
        @Schema(example = "Sin internet en la oficina")
        @NotBlank(message = "El título es obligatorio")
        @Size(min = 5, max = 120, message = "El título debe tener entre 5 y 120 caracteres")
        String titulo,

        @Schema(example = "La oficina principal perdió la conexión a internet.")
        @NotBlank(message = "La descripción es obligatoria")
        @Size(min = 10, max = 1000, message = "La descripción debe tener entre 10 y 1000 caracteres")
        String descripcion,

        @Schema(example = "ALTA")
        @NotNull(message = "La prioridad es obligatoria")
        Prioridad prioridad,

        @Schema(example = "1")
        @NotNull(message = "El cliente es obligatorio")
        Long clienteId,

        @Schema(example = "1", description = "Opcional. Identificador del técnico asignado")
        Long tecnicoId,

        @Schema(example = "EN_PROCESO", description = "Opcional. Al crear la solicitud el estado siempre queda ABIERTA. Al actualizar, permite cambiar el estado")
        EstadoSolicitud estado
) {
}
