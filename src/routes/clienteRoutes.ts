import { Router, Request, Response, NextFunction } from 'express';
import { query } from 'express-validator';
import { consultarCliente } from '../controllers/clienteController';
import { IApiResponse } from '../types';

const router = Router();

// Validaciones para los parámetros de consulta
const validarParametros = [
  query('tipoDocumento')
    .notEmpty().withMessage('El tipo de documento es obligatorio')
    .isIn(['C', 'P']).withMessage('El tipo de documento debe ser C (cédula) o P (pasaporte)'),
  query('numeroDocumento')
    .notEmpty().withMessage('El número de documento es obligatorio')
    .isString().withMessage('El número de documento debe ser una cadena de texto')
];

// Ruta para consultar cliente
router.get('/cliente', validarParametros, consultarCliente);

// Ruta de prueba para forzar error 500
router.get('/test-500', (req: Request, res: Response, next: NextFunction) => {
  next(new Error('Error de prueba 500'));
});

// Manejador de errores para validaciones
router.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  if (err) {
    console.error('Error en la ruta:', err);
    const response: IApiResponse = {
      codigo: 500,
      mensaje: 'Error interno del servidor',
      detalles: process.env.NODE_ENV === 'development' ? err.message : undefined
    };
    return res.status(500).json(response);
  }
  next();
});

export default router;
