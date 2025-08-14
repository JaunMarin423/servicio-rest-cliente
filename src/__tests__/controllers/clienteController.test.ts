import { consultarCliente } from '../../controllers/clienteController';
import { createMockRequest, createMockResponse } from '../test-utils';
import { IApiResponse } from '../../types';

describe('ClienteController', () => {
  describe('consultarCliente', () => {
    it('debe retornar 200 con los datos del cliente cuando el documento es válido', () => {
      // Arrange
      const req = createMockRequest({
        tipoDocumento: 'C',
        numeroDocumento: '23445322'
      });
      const res = createMockResponse();

      // Act
      consultarCliente(req as any, res as any);

      // Assert
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining<IApiResponse>({
          codigo: 200,
          mensaje: expect.any(String),
          datos: expect.objectContaining({
            primerNombre: 'Juan',
            primerApellido: 'Pérez',
            ciudadResidencia: 'Bogotá D.C.'
          })
        })
      );
    });

    it('debe retornar 400 cuando el tipo de documento no es válido', () => {
      // Arrange
      const req = createMockRequest({
        tipoDocumento: 'X',
        numeroDocumento: '12345678'
      });
      const res = createMockResponse();

      // Act
      consultarCliente(req as any, res as any);

      // Assert
      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          codigo: 400,
          mensaje: expect.stringContaining('Tipo de documento no válido')
        })
      );
    });

    it('debe retornar 404 cuando el cliente no existe', () => {
      // Arrange
      const req = createMockRequest({
        tipoDocumento: 'C',
        numeroDocumento: '99999999'
      });
      const res = createMockResponse();

      // Act
      consultarCliente(req as any, res as any);

      // Assert
      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          codigo: 404,
          mensaje: expect.any(String)
        })
      );
    });

    it('debe retornar 404 cuando el número de documento no coincide con el mock', () => {
      // Arrange
      const req = createMockRequest({
        tipoDocumento: 'C',
        numeroDocumento: '' // Número de documento vacío
      });
      const res = createMockResponse();

      // Act
      consultarCliente(req as any, res as any);

      // Assert
      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          codigo: 404,
          mensaje: expect.any(String)
        })
      );
    });
  });
});
