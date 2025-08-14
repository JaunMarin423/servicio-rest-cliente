package com.example.clienteservice.dto;

import com.example.clienteservice.model.Cliente;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ClienteResponse {
    private int codigo;
    private String mensaje;
    private Cliente datos;
}