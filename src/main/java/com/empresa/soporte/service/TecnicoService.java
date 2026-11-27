package com.empresa.soporte.service;

import com.empresa.soporte.dto.TecnicoRequest;
import com.empresa.soporte.model.Tecnico;

import java.util.List;

public interface TecnicoService {

    List<Tecnico> listar();

    Tecnico buscarPorId(Long id);

    Tecnico crear(TecnicoRequest request);

    Tecnico actualizar(Long id, TecnicoRequest request);

    void eliminar(Long id);

    boolean existe(Long id);
}
