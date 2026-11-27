package com.empresa.soporte.service;

import com.empresa.soporte.dto.TecnicoRequest;
import com.empresa.soporte.exception.RecursoNoEncontradoException;
import com.empresa.soporte.exception.ReglaNegocioException;
import com.empresa.soporte.model.Tecnico;
import org.springframework.context.annotation.Lazy;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class TecnicoServiceImpl implements TecnicoService {

    private final Map<Long, Tecnico> tecnicos = new ConcurrentHashMap<>();
    private final AtomicLong secuencia = new AtomicLong(0);
    private final SolicitudService solicitudService;

    public TecnicoServiceImpl(@Lazy SolicitudService solicitudService) {
        this.solicitudService = solicitudService;
    }

    @Override
    public List<Tecnico> listar() {
        return tecnicos.values().stream()
                .sorted(Comparator.comparing(Tecnico::getId))
                .toList();
    }

    @Override
    public Tecnico buscarPorId(Long id) {
        Tecnico tecnico = tecnicos.get(id);
        if (tecnico == null) {
            throw new RecursoNoEncontradoException("Técnico no encontrado con id " + id);
        }
        return tecnico;
    }

    @Override
    public Tecnico crear(TecnicoRequest request) {
        Tecnico tecnico = new Tecnico();
        tecnico.setId(secuencia.incrementAndGet());
        aplicar(tecnico, request);
        tecnicos.put(tecnico.getId(), tecnico);
        return tecnico;
    }

    @Override
    public Tecnico actualizar(Long id, TecnicoRequest request) {
        Tecnico tecnico = buscarPorId(id);
        aplicar(tecnico, request);
        tecnicos.put(id, tecnico);
        return tecnico;
    }

    @Override
    public void eliminar(Long id) {
        buscarPorId(id);
        if (solicitudService.tieneSolicitudesActivasPorTecnico(id)) {
            throw new ReglaNegocioException(
                    "No se puede eliminar el técnico porque tiene solicitudes abiertas o en proceso");
        }
        tecnicos.remove(id);
    }

    @Override
    public boolean existe(Long id) {
        return id != null && tecnicos.containsKey(id);
    }

    private void aplicar(Tecnico tecnico, TecnicoRequest request) {
        tecnico.setNombre(request.nombre().trim());
        tecnico.setCorreo(request.correo().trim());
        tecnico.setEspecialidad(request.especialidad().trim());
    }
}
