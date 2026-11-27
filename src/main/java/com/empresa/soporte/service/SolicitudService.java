package com.empresa.soporte.service;

import com.empresa.soporte.dto.SolicitudRequest;
import com.empresa.soporte.model.EstadoSolicitud;
import com.empresa.soporte.model.Prioridad;
import com.empresa.soporte.model.Solicitud;

import java.util.List;

public interface SolicitudService {

    List<Solicitud> listar(EstadoSolicitud estado, Prioridad prioridad, Long clienteId);

    Solicitud buscarPorId(Long id);

    Solicitud crear(SolicitudRequest request);

    Solicitud actualizar(Long id, SolicitudRequest request);

    void eliminar(Long id);

    boolean tieneSolicitudesActivasPorCliente(Long clienteId);

    boolean tieneSolicitudesActivasPorTecnico(Long tecnicoId);
}
