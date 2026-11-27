package com.empresa.soporte.controller;

import com.empresa.soporte.dto.TecnicoRequest;
import com.empresa.soporte.model.Tecnico;
import com.empresa.soporte.service.TecnicoService;
import io.swagger.v3.oas.annotations.Operation;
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
import org.springframework.web.bind.annotation.RestController;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/tecnicos")
@Tag(name = "Técnicos", description = "Registro de los técnicos que atienden las solicitudes")
public class TecnicoController {

    private final TecnicoService tecnicoService;

    public TecnicoController(TecnicoService tecnicoService) {
        this.tecnicoService = tecnicoService;
    }

    @GetMapping
    @Operation(summary = "Listar técnicos")
    public List<Tecnico> listar() {
        return tecnicoService.listar();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Consultar un técnico")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Técnico encontrado"),
            @ApiResponse(responseCode = "404", description = "Técnico no encontrado")
    })
    public Tecnico buscar(@PathVariable Long id) {
        return tecnicoService.buscarPorId(id);
    }

    @PostMapping
    @Operation(summary = "Registrar un técnico")
    @ApiResponses({
            @ApiResponse(responseCode = "201", description = "Técnico registrado"),
            @ApiResponse(responseCode = "400", description = "Datos inválidos")
    })
    public ResponseEntity<Tecnico> crear(@Valid @RequestBody TecnicoRequest request) {
        Tecnico creado = tecnicoService.crear(request);
        return ResponseEntity.created(URI.create("/api/tecnicos/" + creado.getId())).body(creado);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Actualizar un técnico")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Técnico actualizado"),
            @ApiResponse(responseCode = "400", description = "Datos inválidos"),
            @ApiResponse(responseCode = "404", description = "Técnico no encontrado")
    })
    public Tecnico actualizar(@PathVariable Long id, @Valid @RequestBody TecnicoRequest request) {
        return tecnicoService.actualizar(id, request);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Eliminar un técnico")
    @ApiResponses({
            @ApiResponse(responseCode = "204", description = "Técnico eliminado"),
            @ApiResponse(responseCode = "404", description = "Técnico no encontrado"),
            @ApiResponse(responseCode = "409", description = "El técnico tiene solicitudes abiertas o en proceso")
    })
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        tecnicoService.eliminar(id);
        return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }
}
