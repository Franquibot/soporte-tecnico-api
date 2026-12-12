package com.empresa.soporte.service;

import com.empresa.soporte.model.Solicitud;

import java.util.List;

public interface SolicitudService {

    List<Solicitud> listarTodas();

    Solicitud obtenerPorId(Long id);

    Solicitud crear(Solicitud solicitud);

    Solicitud actualizar(Long id, Solicitud solicitud);

    void eliminar(Long id);
}
