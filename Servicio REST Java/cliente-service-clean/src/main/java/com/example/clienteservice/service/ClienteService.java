package com.example.clienteservice.service;

import com.example.clienteservice.dto.ClienteResponse;
import com.example.clienteservice.exception.ClienteNotFoundException;
import com.example.clienteservice.model.Cliente;
import org.springframework.stereotype.Service;

@Service
public class ClienteService {
    
    public ClienteResponse consultarCliente(String tipoDocumento, String numeroDocumento) {
        // Validar tipo de documento
        if (!tipoDocumento.equals("C") && !tipoDocumento.equals("P")) {
            throw new IllegalArgumentException("El tipo de documento debe ser 'C' (cédula) o 'P' (pasaporte)");
        }

        // Validar número de documento
        if (numeroDocumento == null || numeroDocumento.trim().isEmpty()) {
            throw new IllegalArgumentException("El número de documento es obligatorio");
        }

        // Mock de datos (solo para ejemplo)
        if (tipoDocumento.equals("C") && numeroDocumento.equals("23445322")) {
            Cliente cliente = new Cliente(
                "Juan", "Pablo", "Pérez", "Gómez",
                "3001234567", "Calle 123 #45-67", "Bogotá D.C."
            );
            return new ClienteResponse(200, "Cliente encontrado", cliente);
        }

        throw new ClienteNotFoundException("No se encontró ningún cliente con los datos proporcionados");
    }
}