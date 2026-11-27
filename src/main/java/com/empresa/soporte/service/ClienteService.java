package com.empresa.soporte.service;

import com.empresa.soporte.dto.ClienteRequest;
import com.empresa.soporte.model.Cliente;

import java.util.List;

public interface ClienteService {

    List<Cliente> listar();

    Cliente buscarPorId(Long id);

    Cliente crear(ClienteRequest request);

    Cliente actualizar(Long id, ClienteRequest request);

    void eliminar(Long id);

    boolean existe(Long id);
}
