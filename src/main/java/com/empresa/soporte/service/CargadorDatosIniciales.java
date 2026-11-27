package com.empresa.soporte.service;

import com.empresa.soporte.dto.ClienteRequest;
import com.empresa.soporte.dto.SolicitudRequest;
import com.empresa.soporte.dto.TecnicoRequest;
import com.empresa.soporte.model.EstadoSolicitud;
import com.empresa.soporte.model.Prioridad;
import com.empresa.soporte.model.Solicitud;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class CargadorDatosIniciales implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(CargadorDatosIniciales.class);

    private final ClienteService clienteService;
    private final TecnicoService tecnicoService;
    private final SolicitudService solicitudService;

    public CargadorDatosIniciales(
            ClienteService clienteService,
            TecnicoService tecnicoService,
            SolicitudService solicitudService) {
        this.clienteService = clienteService;
        this.tecnicoService = tecnicoService;
        this.solicitudService = solicitudService;
    }

    @Override
    public void run(String... args) {
        clienteService.crear(new ClienteRequest(
                "Ana Pérez", "ana.perez@correo.com", "999111222", "TechAndes"));
        clienteService.crear(new ClienteRequest(
                "Luis Gómez", "luis.gomez@correo.com", "999333444", "NovaSoft"));

        tecnicoService.crear(new TecnicoRequest(
                "Carla Ruiz", "carla.ruiz@empresa.com", "Redes"));
        tecnicoService.crear(new TecnicoRequest(
                "Marco Díaz", "marco.diaz@empresa.com", "Software"));

        solicitudService.crear(new SolicitudRequest(
                "Sin internet en la oficina",
                "La oficina principal perdió la conexión a internet y el equipo no puede trabajar.",
                Prioridad.ALTA,
                1L,
                null,
                null));

        Solicitud enProceso = solicitudService.crear(new SolicitudRequest(
                "Error al iniciar el sistema de ventas",
                "El sistema de ventas muestra un error al abrir la caja del día.",
                Prioridad.MEDIA,
                2L,
                1L,
                null));
        solicitudService.actualizar(enProceso.getId(), new SolicitudRequest(
                enProceso.getTitulo(),
                enProceso.getDescripcion(),
                enProceso.getPrioridad(),
                enProceso.getClienteId(),
                1L,
                EstadoSolicitud.EN_PROCESO));

        Solicitud resuelta = solicitudService.crear(new SolicitudRequest(
                "Actualización del antivirus",
                "Se solicita actualizar el antivirus de los equipos del área administrativa.",
                Prioridad.BAJA,
                1L,
                2L,
                null));
        solicitudService.actualizar(resuelta.getId(), new SolicitudRequest(
                resuelta.getTitulo(),
                resuelta.getDescripcion(),
                resuelta.getPrioridad(),
                resuelta.getClienteId(),
                2L,
                EstadoSolicitud.RESUELTA));

        log.info("Datos de ejemplo cargados: 2 clientes, 2 técnicos y 3 solicitudes");
    }
}
