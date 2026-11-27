package com.empresa.soporte.controller;

import com.empresa.soporte.dto.SolicitudRequest;
import com.empresa.soporte.model.EstadoSolicitud;
import com.empresa.soporte.model.Prioridad;
import com.empresa.soporte.model.Solicitud;
import com.empresa.soporte.service.SolicitudService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/solicitudes")
@Tag(name = "Solicitudes", description = "Registro y seguimiento de las solicitudes de soporte técnico")
public class SolicitudController {

    private final SolicitudService solicitudService;

    public SolicitudController(SolicitudService solicitudService) {
        this.solicitudService = solicitudService;
    }

    @GetMapping
    @Operation(summary = "Listar solicitudes", description = "Devuelve las solicitudes. Los filtros de estado, prioridad y cliente son opcionales.")
    public List<Solicitud> listar(
            @Parameter(description = "ABIERTA, EN_PROCESO, RESUELTA o CERRADA")
            @RequestParam(required = false) EstadoSolicitud estado,
            @Parameter(description = "BAJA, MEDIA o ALTA")
            @RequestParam(required = false) Prioridad prioridad,
            @Parameter(description = "Identificador del cliente")
            @RequestParam(required = false) Long clienteId) {
        return solicitudService.listar(estado, prioridad, clienteId);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Consultar una solicitud")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Solicitud encontrada"),
            @ApiResponse(responseCode = "404", description = "Solicitud no encontrada")
    })
    public Solicitud buscar(@PathVariable Long id) {
        return solicitudService.buscarPorId(id);
    }

    @PostMapping
    @Operation(summary = "Registrar una solicitud", description = "El estado inicial siempre es ABIERTA, aunque el cuerpo envíe otro valor. El técnico es opcional.")
    @ApiResponses({
            @ApiResponse(responseCode = "201", description = "Solicitud registrada"),
            @ApiResponse(responseCode = "400", description = "Datos inválidos"),
            @ApiResponse(responseCode = "409", description = "El cliente o el técnico indicado no existe")
    })
    public ResponseEntity<Solicitud> crear(@Valid @RequestBody SolicitudRequest request) {
        Solicitud creada = solicitudService.crear(request);
        return ResponseEntity.created(URI.create("/api/solicitudes/" + creada.getId())).body(creada);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Actualizar una solicitud", description = "Si no se envía estado, se conserva el actual. Enviar tecnicoId en null quita la asignación.")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Solicitud actualizada"),
            @ApiResponse(responseCode = "400", description = "Datos inválidos"),
            @ApiResponse(responseCode = "404", description = "Solicitud no encontrada"),
            @ApiResponse(responseCode = "409", description = "El cliente o el técnico indicado no existe")
    })
    public Solicitud actualizar(@PathVariable Long id, @Valid @RequestBody SolicitudRequest request) {
        return solicitudService.actualizar(id, request);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Eliminar una solicitud")
    @ApiResponses({
            @ApiResponse(responseCode = "204", description = "Solicitud eliminada"),
            @ApiResponse(responseCode = "404", description = "Solicitud no encontrada")
    })
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        solicitudService.eliminar(id);
        return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }
}
