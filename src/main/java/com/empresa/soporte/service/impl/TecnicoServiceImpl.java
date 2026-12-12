package com.empresa.soporte.service.impl;

import com.empresa.soporte.exception.ResourceNotFoundException;
import com.empresa.soporte.model.Tecnico;
import com.empresa.soporte.service.TecnicoService;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class TecnicoServiceImpl implements TecnicoService {

    private final Map<Long, Tecnico> tecnicos = new ConcurrentHashMap<>();
    private final AtomicLong secuencia = new AtomicLong(1);

    public TecnicoServiceImpl() {
        Tecnico demo = new Tecnico(secuencia.getAndIncrement(), "Carlos Ruiz",
                "carlos.ruiz@soporte.com", "Redes e infraestructura", true);
        tecnicos.put(demo.getId(), demo);
    }

    @Override
    public List<Tecnico> listarTodos() {
        return new ArrayList<>(tecnicos.values());
    }

    @Override
    public Tecnico obtenerPorId(Long id) {
        Tecnico tecnico = tecnicos.get(id);
        if (tecnico == null) {
            throw new ResourceNotFoundException("Tecnico no encontrado con id: " + id);
        }
        return tecnico;
    }

    @Override
    public Tecnico crear(Tecnico tecnico) {
        Long id = secuencia.getAndIncrement();
        tecnico.setId(id);
        tecnicos.put(id, tecnico);
        return tecnico;
    }

    @Override
    public Tecnico actualizar(Long id, Tecnico datos) {
        Tecnico existente = obtenerPorId(id);
        existente.setNombre(datos.getNombre());
        existente.setEmail(datos.getEmail());
        existente.setEspecialidad(datos.getEspecialidad());
        existente.setDisponible(datos.isDisponible());
        tecnicos.put(id, existente);
        return existente;
    }

    @Override
    public void eliminar(Long id) {
        obtenerPorId(id);
        tecnicos.remove(id);
    }
}
