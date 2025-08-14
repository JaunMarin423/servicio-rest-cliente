import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { ICliente, IApiResponse } from '../types';

// Datos mock para el cliente con cédula 23445322
const MOCK_CLIENTE: ICliente = {
  tipoDocumento: 'C',
  numeroDocumento: '23445322',
  primerNombre: 'Juan',
  segundoNombre: 'Pablo',
  primerApellido: 'Pérez',
  segundoApellido: 'Gómez',
  telefono: '3001234567',
  direccion: 'Calle 123 #45-67',
  ciudadResidencia: 'Bogotá D.C.'
};

export const consultarCliente = (req: Request, res: Response): void => {
  try {
    // Validar errores de validación
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const response: IApiResponse = { 
        codigo: 400,
        mensaje: 'Error en la validación de datos',
        errores: errors.array() 
      };
      res.status(400).json(response);
      return;
    }

    const { tipoDocumento, numeroDocumento } = req.query as { 
      tipoDocumento: string; 
      numeroDocumento: string 
    };

    // Validar tipo de documento
    if (!['C', 'P'].includes(tipoDocumento)) {
      const response: IApiResponse = {
        codigo: 400,
        mensaje: 'Tipo de documento no válido. Use C para cédula o P para pasaporte.'
      };
      res.status(400).json(response);
      return;
    }

    // Validar que el número de documento sea el mockeado
    if (tipoDocumento === 'C' && numeroDocumento === '23445322') {
      const response: IApiResponse<Omit<ICliente, 'tipoDocumento' | 'numeroDocumento'>> = {
        codigo: 200,
        mensaje: 'Cliente encontrado',
        datos: {
          primerNombre: MOCK_CLIENTE.primerNombre,
          segundoNombre: MOCK_CLIENTE.segundoNombre,
          primerApellido: MOCK_CLIENTE.primerApellido,
          segundoApellido: MOCK_CLIENTE.segundoApellido,
          telefono: MOCK_CLIENTE.telefono,
          direccion: MOCK_CLIENTE.direccion,
          ciudadResidencia: MOCK_CLIENTE.ciudadResidencia
        }
      };
      res.status(200).json(response);
      return;
    }

    // Si no es el cliente mockeado, retornar 404
    const response: IApiResponse = {
      codigo: 404,
      mensaje: 'Cliente no encontrado',
      detalles: 'No se encontró ningún cliente con los datos proporcionados'
    };
    res.status(404).json(response);

  } catch (error) {
    console.error('Error en consultarCliente:', error);
    const response: IApiResponse = {
      codigo: 500,
      mensaje: 'Error interno del servidor',
      detalles: process.env.NODE_ENV === 'development' ? (error as Error).message : undefined
    };
    res.status(500).json(response);
  }
};
