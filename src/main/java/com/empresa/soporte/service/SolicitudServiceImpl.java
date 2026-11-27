package com.empresa.soporte.service;

import com.empresa.soporte.dto.SolicitudRequest;
import com.empresa.soporte.exception.RecursoNoEncontradoException;
import com.empresa.soporte.exception.ReglaNegocioException;
import com.empresa.soporte.model.EstadoSolicitud;
import com.empresa.soporte.model.Prioridad;
import com.empresa.soporte.model.Solicitud;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class SolicitudServiceImpl implements SolicitudService {

    private final Map<Long, Solicitud> solicitudes = new ConcurrentHashMap<>();
    private final AtomicLong secuencia = new AtomicLong(0);
    private final ClienteService clienteService;
    private final TecnicoService tecnicoService;

    public SolicitudServiceImpl(ClienteService clienteService, TecnicoService tecnicoService) {
        this.clienteService = clienteService;
        this.tecnicoService = tecnicoService;
    }

    @Override
    public List<Solicitud> listar(EstadoSolicitud estado, Prioridad prioridad, Long clienteId) {
        return solicitudes.values().stream()
                .filter(solicitud -> estado == null || solicitud.getEstado() == estado)
                .filter(solicitud -> prioridad == null || solicitud.getPrioridad() == prioridad)
                .filter(solicitud -> clienteId == null || clienteId.equals(solicitud.getClienteId()))
                .sorted(Comparator.comparing(Solicitud::getId))
                .toList();
    }

    @Override
    public Solicitud buscarPorId(Long id) {
        Solicitud solicitud = solicitudes.get(id);
        if (solicitud == null) {
            throw new RecursoNoEncontradoException("Solicitud no encontrada con id " + id);
        }
        return solicitud;
    }

    @Override
    public Solicitud crear(SolicitudRequest request) {
        validarReferencias(request);
        LocalDateTime ahora = LocalDateTime.now();
        Solicitud solicitud = new Solicitud();
        solicitud.setId(secuencia.incrementAndGet());
        solicitud.setTitulo(request.titulo().trim());
        solicitud.setDescripcion(request.descripcion().trim());
        solicitud.setPrioridad(request.prioridad());
        solicitud.setEstado(EstadoSolicitud.ABIERTA);
        solicitud.setClienteId(request.clienteId());
        solicitud.setTecnicoId(request.tecnicoId());
        solicitud.setFechaCreacion(ahora);
        solicitud.setFechaActualizacion(ahora);
        solicitudes.put(solicitud.getId(), solicitud);
        return solicitud;
    }

    @Override
    public Solicitud actualizar(Long id, SolicitudRequest request) {
        Solicitud solicitud = buscarPorId(id);
        validarReferencias(request);
        solicitud.setTitulo(request.titulo().trim());
        solicitud.setDescripcion(request.descripcion().trim());
        solicitud.setPrioridad(request.prioridad());
        solicitud.setClienteId(request.clienteId());
        solicitud.setTecnicoId(request.tecnicoId());
        if (request.estado() != null) {
            solicitud.setEstado(request.estado());
        }
        solicitud.setFechaActualizacion(LocalDateTime.now());
        solicitudes.put(id, solicitud);
        return solicitud;
    }

    @Override
    public void eliminar(Long id) {
        buscarPorId(id);
        solicitudes.remove(id);
    }

    @Override
    public boolean tieneSolicitudesActivasPorCliente(Long clienteId) {
        return solicitudes.values().stream()
                .anyMatch(solicitud -> clienteId.equals(solicitud.getClienteId()) && esActiva(solicitud));
    }

    @Override
    public boolean tieneSolicitudesActivasPorTecnico(Long tecnicoId) {
        return solicitudes.values().stream()
                .anyMatch(solicitud -> tecnicoId.equals(solicitud.getTecnicoId()) && esActiva(solicitud));
    }

    private void validarReferencias(SolicitudRequest request) {
        if (!clienteService.existe(request.clienteId())) {
            throw new ReglaNegocioException(
                    "No se puede guardar la solicitud porque el cliente indicado no existe");
        }
        if (request.tecnicoId() != null && !tecnicoService.existe(request.tecnicoId())) {
            throw new ReglaNegocioException(
                    "No se puede guardar la solicitud porque el técnico indicado no existe");
        }
    }

    private boolean esActiva(Solicitud solicitud) {
        return solicitud.getEstado() == EstadoSolicitud.ABIERTA
                || solicitud.getEstado() == EstadoSolicitud.EN_PROCESO;
    }
}
