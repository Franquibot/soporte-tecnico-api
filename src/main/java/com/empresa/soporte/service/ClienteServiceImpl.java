package com.empresa.soporte.service;

import com.empresa.soporte.dto.ClienteRequest;
import com.empresa.soporte.exception.RecursoNoEncontradoException;
import com.empresa.soporte.exception.ReglaNegocioException;
import com.empresa.soporte.model.Cliente;
import org.springframework.context.annotation.Lazy;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class ClienteServiceImpl implements ClienteService {

    private final Map<Long, Cliente> clientes = new ConcurrentHashMap<>();
    private final AtomicLong secuencia = new AtomicLong(0);
    private final SolicitudService solicitudService;

    public ClienteServiceImpl(@Lazy SolicitudService solicitudService) {
        this.solicitudService = solicitudService;
    }

    @Override
    public List<Cliente> listar() {
        return clientes.values().stream()
                .sorted(Comparator.comparing(Cliente::getId))
                .toList();
    }

    @Override
    public Cliente buscarPorId(Long id) {
        Cliente cliente = clientes.get(id);
        if (cliente == null) {
            throw new RecursoNoEncontradoException("Cliente no encontrado con id " + id);
        }
        return cliente;
    }

    @Override
    public Cliente crear(ClienteRequest request) {
        Cliente cliente = new Cliente();
        cliente.setId(secuencia.incrementAndGet());
        aplicar(cliente, request);
        clientes.put(cliente.getId(), cliente);
        return cliente;
    }

    @Override
    public Cliente actualizar(Long id, ClienteRequest request) {
        Cliente cliente = buscarPorId(id);
        aplicar(cliente, request);
        clientes.put(id, cliente);
        return cliente;
    }

    @Override
    public void eliminar(Long id) {
        buscarPorId(id);
        if (solicitudService.tieneSolicitudesActivasPorCliente(id)) {
            throw new ReglaNegocioException(
                    "No se puede eliminar el cliente porque tiene solicitudes abiertas o en proceso");
        }
        clientes.remove(id);
    }

    @Override
    public boolean existe(Long id) {
        return id != null && clientes.containsKey(id);
    }

    private void aplicar(Cliente cliente, ClienteRequest request) {
        cliente.setNombre(request.nombre().trim());
        cliente.setCorreo(request.correo().trim());
        cliente.setTelefono(request.telefono().trim());
        cliente.setEmpresa(request.empresa().trim());
    }
}
