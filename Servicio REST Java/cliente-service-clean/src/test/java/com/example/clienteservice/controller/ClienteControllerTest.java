package com.example.clienteservice.controller;

import com.example.clienteservice.dto.ClienteResponse;
import com.example.clienteservice.exception.ClienteNotFoundException;
import com.example.clienteservice.model.Cliente;
import com.example.clienteservice.service.ClienteService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ClienteControllerTest {

    @Mock
    private ClienteService clienteService;

    @InjectMocks
    private ClienteController clienteController;

    private Cliente clienteMock;

    @BeforeEach
    void setUp() {
        clienteMock = new Cliente(
            "Juan", "Pablo", "Pérez", "Gómez",
            "3001234567", "Calle 123 #45-67", "Bogotá D.C."
        );
    }

    @Test
    void consultarCliente_CedulaValida_Retorna200() {
        // Arrange
        ClienteResponse responseMock = new ClienteResponse(200, "Cliente encontrado", clienteMock);
        when(clienteService.consultarCliente("C", "23445322")).thenReturn(responseMock);

        // Act
        ResponseEntity<ClienteResponse> response = clienteController.consultarCliente("C", "23445322");

        // Assert
        assertNotNull(response);
        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertNotNull(response.getBody());
        assertEquals(200, response.getBody().getCodigo());
        assertEquals("Cliente encontrado", response.getBody().getMensaje());
        assertNotNull(response.getBody().getDatos());
    }

    @Test
    void consultarCliente_TipoDocumentoInvalido_Retorna400() {
        // Arrange
        String errorMessage = "El tipo de documento debe ser 'C' (cédula) o 'P' (pasaporte)";
        when(clienteService.consultarCliente("X", "12345678"))
            .thenThrow(new IllegalArgumentException(errorMessage));

        // Act
        ResponseEntity<ClienteResponse> response = clienteController.consultarCliente("X", "12345678");

        // Assert
        assertNotNull(response);
        assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode());
        assertNotNull(response.getBody());
        assertEquals(400, response.getBody().getCodigo());
        assertTrue(response.getBody().getMensaje().contains(errorMessage));
        assertNull(response.getBody().getDatos());
    }

    @Test
    void consultarCliente_ClienteNoEncontrado_Retorna404() {
        // Arrange
        String errorMessage = "No se encontró ningún cliente con los datos proporcionados";
        when(clienteService.consultarCliente("C", "99999999"))
            .thenThrow(new ClienteNotFoundException(errorMessage));

        // Act
        ResponseEntity<ClienteResponse> response = clienteController.consultarCliente("C", "99999999");

        // Assert
        assertNotNull(response);
        assertEquals(HttpStatus.NOT_FOUND, response.getStatusCode());
        assertNotNull(response.getBody());
        assertEquals(404, response.getBody().getCodigo());
        assertEquals(errorMessage, response.getBody().getMensaje());
        assertNull(response.getBody().getDatos());
    }

    @Test
    @DisplayName("Debería manejar errores 500 correctamente")
    void testError_Retorna500() {
        // Arrange
        when(clienteService.consultarCliente(anyString(), anyString()))
            .thenThrow(new RuntimeException("Error de prueba para validar el manejo de errores 500"));

        // Act
        ResponseEntity<ClienteResponse> response = clienteController.consultarCliente("C", "123");

        // Assert
        assertNotNull(response);
        assertEquals(HttpStatus.INTERNAL_SERVER_ERROR, response.getStatusCode());
        assertNotNull(response.getBody());
        assertEquals(500, response.getBody().getCodigo());
        assertEquals("Error interno del servidor", response.getBody().getMensaje());
    }
}
