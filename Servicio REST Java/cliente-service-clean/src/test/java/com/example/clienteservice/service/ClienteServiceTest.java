package com.example.clienteservice.service;

import com.example.clienteservice.dto.ClienteResponse;
import com.example.clienteservice.exception.ClienteNotFoundException;
import com.example.clienteservice.model.Cliente;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.junit.jupiter.api.Assertions.*;

@ExtendWith(MockitoExtension.class)
class ClienteServiceTest {

    @InjectMocks
    private ClienteService clienteService;

    @Test
    void consultarCliente_CedulaValida_RetornaCliente() {
        // Arrange
        String tipoDocumento = "C";
        String numeroDocumento = "23445322";

        // Act
        ClienteResponse response = clienteService.consultarCliente(tipoDocumento, numeroDocumento);

        // Assert
        assertNotNull(response);
        assertEquals(200, response.getCodigo());
        assertNotNull(response.getDatos());
        assertEquals("Juan", response.getDatos().getPrimerNombre());
        assertEquals("Pérez", response.getDatos().getPrimerApellido());
    }

    @Test
    void consultarCliente_TipoDocumentoInvalido_LanzaExcepcion() {
        // Arrange
        String tipoDocumento = "X";
        String numeroDocumento = "12345678";

        // Act & Assert
        IllegalArgumentException exception = assertThrows(IllegalArgumentException.class, () -> {
            clienteService.consultarCliente(tipoDocumento, numeroDocumento);
        });

        assertEquals("El tipo de documento debe ser 'C' (cédula) o 'P' (pasaporte)", exception.getMessage());
    }

    @Test
    void consultarCliente_NumeroDocumentoVacio_LanzaExcepcion() {
        // Arrange
        String tipoDocumento = "C";
        String numeroDocumento = "";

        // Act & Assert
        IllegalArgumentException exception = assertThrows(IllegalArgumentException.class, () -> {
            clienteService.consultarCliente(tipoDocumento, numeroDocumento);
        });

        assertEquals("El número de documento es obligatorio", exception.getMessage());
    }

    @Test
    void consultarCliente_ClienteNoEncontrado_LanzaExcepcion() {
        // Arrange
        String tipoDocumento = "C";
        String numeroDocumento = "99999999";

        // Act & Assert
        ClienteNotFoundException exception = assertThrows(ClienteNotFoundException.class, () -> {
            clienteService.consultarCliente(tipoDocumento, numeroDocumento);
        });

        assertEquals("No se encontró ningún cliente con los datos proporcionados", exception.getMessage());
    }
}
