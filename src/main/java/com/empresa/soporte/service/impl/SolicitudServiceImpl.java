package com.empresa.soporte.service.impl;

import com.empresa.soporte.exception.BusinessException;
import com.empresa.soporte.exception.ResourceNotFoundException;
import com.empresa.soporte.model.EstadoSolicitud;
import com.empresa.soporte.model.Solicitud;
import com.empresa.soporte.service.ClienteService;
import com.empresa.soporte.service.SolicitudService;
import com.empresa.soporte.service.TecnicoService;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class SolicitudServiceImpl implements SolicitudService {

    private final Map<Long, Solicitud> solicitudes = new ConcurrentHashMap<>();
    private final AtomicLong secuencia = new AtomicLong(1);
    private final ClienteService clienteService;
    private final TecnicoService tecnicoService;

    public SolicitudServiceImpl(ClienteService clienteService, TecnicoService tecnicoService) {
        this.clienteService = clienteService;
        this.tecnicoService = tecnicoService;

        LocalDateTime ahora = LocalDateTime.now();
        Solicitud demo = new Solicitud(
                secuencia.getAndIncrement(),
                "Falla de conexion a VPN",
                "El cliente no puede conectarse a la VPN corporativa desde hace dos dias.",
                com.empresa.soporte.model.Prioridad.ALTA,
                EstadoSolicitud.ABIERTA,
                1L,
                1L,
                ahora,
                ahora
        );
        solicitudes.put(demo.getId(), demo);
    }

    @Override
    public List<Solicitud> listarTodas() {
        return new ArrayList<>(solicitudes.values());
    }

    @Override
    public Solicitud obtenerPorId(Long id) {
        Solicitud solicitud = solicitudes.get(id);
        if (solicitud == null) {
            throw new ResourceNotFoundException("Solicitud no encontrada con id: " + id);
        }
        return solicitud;
    }

    @Override
    public Solicitud crear(Solicitud solicitud) {
        clienteService.obtenerPorId(solicitud.getClienteId());

        if (solicitud.getTecnicoId() != null) {
            tecnicoService.obtenerPorId(solicitud.getTecnicoId());
        }

        Long id = secuencia.getAndIncrement();
        LocalDateTime ahora = LocalDateTime.now();

        solicitud.setId(id);
        if (solicitud.getEstado() == null) {
            solicitud.setEstado(EstadoSolicitud.ABIERTA);
        }
        solicitud.setFechaCreacion(ahora);
        solicitud.setFechaActualizacion(ahora);

        solicitudes.put(id, solicitud);
        return solicitud;
    }

    @Override
    public Solicitud actualizar(Long id, Solicitud datos) {
        Solicitud existente = obtenerPorId(id);

        clienteService.obtenerPorId(datos.getClienteId());
        if (datos.getTecnicoId() != null) {
            tecnicoService.obtenerPorId(datos.getTecnicoId());
        }

        if (existente.getEstado() == EstadoSolicitud.CERRADA
                || existente.getEstado() == EstadoSolicitud.CANCELADA) {
            throw new BusinessException(
                    "No se puede actualizar una solicitud en estado " + existente.getEstado());
        }

        existente.setTitulo(datos.getTitulo());
        existente.setDescripcion(datos.getDescripcion());
        existente.setPrioridad(datos.getPrioridad());
        existente.setClienteId(datos.getClienteId());
        existente.setTecnicoId(datos.getTecnicoId());

        if (datos.getEstado() != null) {
            existente.setEstado(datos.getEstado());
        }

        existente.setFechaActualizacion(LocalDateTime.now());
        solicitudes.put(id, existente);
        return existente;
    }

    @Override
    public void eliminar(Long id) {
        obtenerPorId(id);
        solicitudes.remove(id);
    }
}
