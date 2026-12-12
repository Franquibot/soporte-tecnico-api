package com.empresa.soporte.service;

import com.empresa.soporte.model.Tecnico;

import java.util.List;

public interface TecnicoService {

    List<Tecnico> listarTodos();

    Tecnico obtenerPorId(Long id);

    Tecnico crear(Tecnico tecnico);

    Tecnico actualizar(Long id, Tecnico tecnico);

    void eliminar(Long id);
}
