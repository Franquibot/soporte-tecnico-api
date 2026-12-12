package com.empresa.soporte.service.impl;

import com.empresa.soporte.exception.ResourceNotFoundException;
import com.empresa.soporte.model.Cliente;
import com.empresa.soporte.service.ClienteService;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class ClienteServiceImpl implements ClienteService {

    private final Map<Long, Cliente> clientes = new ConcurrentHashMap<>();
    private final AtomicLong secuencia = new AtomicLong(1);

    public ClienteServiceImpl() {
        Cliente demo = new Cliente(secuencia.getAndIncrement(), "Ana Perez",
                "ana.perez@cliente.com", "987654321", "TechCorp SAC");
        clientes.put(demo.getId(), demo);
    }

    @Override
    public List<Cliente> listarTodos() {
        return new ArrayList<>(clientes.values());
    }

    @Override
    public Cliente obtenerPorId(Long id) {
        Cliente cliente = clientes.get(id);
        if (cliente == null) {
            throw new ResourceNotFoundException("Cliente no encontrado con id: " + id);
        }
        return cliente;
    }

    @Override
    public Cliente crear(Cliente cliente) {
        Long id = secuencia.getAndIncrement();
        cliente.setId(id);
        clientes.put(id, cliente);
        return cliente;
    }

    @Override
    public Cliente actualizar(Long id, Cliente datos) {
        Cliente existente = obtenerPorId(id);
        existente.setNombre(datos.getNombre());
        existente.setEmail(datos.getEmail());
        existente.setTelefono(datos.getTelefono());
        existente.setEmpresa(datos.getEmpresa());
        clientes.put(id, existente);
        return existente;
    }

    @Override
    public void eliminar(Long id) {
        obtenerPorId(id);
        clientes.remove(id);
    }
}
