package com.empresa.soporte.controller;

import com.empresa.soporte.model.Tecnico;
import com.empresa.soporte.service.TecnicoService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tecnicos")
@Tag(name = "Técnicos", description = "CRUD de técnicos de soporte")
public class TecnicoController {

    private final TecnicoService tecnicoService;

    public TecnicoController(TecnicoService tecnicoService) {
        this.tecnicoService = tecnicoService;
    }

    @GetMapping
    @Operation(summary = "Listar todos los técnicos")
    public ResponseEntity<List<Tecnico>> listar() {
        return ResponseEntity.ok(tecnicoService.listarTodos());
    }

    @GetMapping("/{id}")
    @Operation(summary = "Obtener un técnico por ID")
    public ResponseEntity<Tecnico> obtener(@PathVariable Long id) {
        return ResponseEntity.ok(tecnicoService.obtenerPorId(id));
    }

    @PostMapping
    @Operation(summary = "Registrar un nuevo técnico")
    public ResponseEntity<Tecnico> crear(@Valid @RequestBody Tecnico tecnico) {
        Tecnico creado = tecnicoService.crear(tecnico);
        return ResponseEntity.status(HttpStatus.CREATED).body(creado);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Actualizar un técnico existente")
    public ResponseEntity<Tecnico> actualizar(@PathVariable Long id,
                                              @Valid @RequestBody Tecnico tecnico) {
        return ResponseEntity.ok(tecnicoService.actualizar(id, tecnico));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Eliminar un técnico")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        tecnicoService.eliminar(id);
        return ResponseEntity.noContent().build();
    }
}
