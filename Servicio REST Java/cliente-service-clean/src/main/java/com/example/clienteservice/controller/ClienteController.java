package com.example.clienteservice.controller;

import com.example.clienteservice.dto.ClienteResponse;
import com.example.clienteservice.exception.ClienteNotFoundException;
import com.example.clienteservice.service.ClienteService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class ClienteController {

    private final ClienteService clienteService;

    @Autowired
    public ClienteController(ClienteService clienteService) {
        this.clienteService = clienteService;
    }

    @GetMapping("/cliente")
    public ResponseEntity<ClienteResponse> consultarCliente(
            @RequestParam String tipoDocumento,
            @RequestParam String numeroDocumento) {
        
        try {
            ClienteResponse response = clienteService.consultarCliente(tipoDocumento, numeroDocumento);
            return ResponseEntity.ok(response);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(
                new ClienteResponse(400, "Error en la validación de datos: " + e.getMessage(), null)
            );
        } catch (ClienteNotFoundException e) {
            return ResponseEntity.status(404).body(
                new ClienteResponse(404, e.getMessage(), null)
            );
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(
                new ClienteResponse(500, "Error interno del servidor", null)
            );
        }
    }

    @GetMapping("/test-500")
    public ResponseEntity<Void> testError() {
        throw new RuntimeException("Error de prueba para validar el manejo de errores 500");
    }
}