package com.empresa.soporte.service;

import com.empresa.soporte.model.Cliente;

import java.util.List;

public interface ClienteService {

    List<Cliente> listarTodos();

    Cliente obtenerPorId(Long id);

    Cliente crear(Cliente cliente);

    Cliente actualizar(Long id, Cliente cliente);

    void eliminar(Long id);
}
