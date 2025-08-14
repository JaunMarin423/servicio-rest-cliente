import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import clienteRoutes from './routes/clienteRoutes';
import { IApiResponse } from './types';

// Crear la aplicación Express
const app = express();

// Configuración de rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // límite de 100 peticiones por ventana
  standardHeaders: true,
  legacyHeaders: false,
  message: 'Demasiadas peticiones desde esta IP, por favor intente de nuevo más tarde.'
});

// Middleware
app.use(helmet()); // Seguridad HTTP
app.use(cors()); // Habilitar CORS
app.use(express.json()); // Parsear JSON
app.use(express.urlencoded({ extended: true })); // Parsear URL-encoded
app.use(morgan('dev')); // Logging de peticiones
app.use(limiter); // Aplicar rate limiting

// Rutas
app.use('/api', clienteRoutes);

// Ruta de prueba
app.get('/', (req: Request, res: Response) => {
  const response: IApiResponse = { 
    codigo: 200,
    mensaje: '¡Servicio REST de Consulta de Cliente funcionando correctamente!',
    datos: {
      entorno: process.env.NODE_ENV || 'development',
      hora: new Date().toISOString(),
      endpoints: [
        'GET /api/cliente?tipoDocumento=C&numeroDocumento=23445322',
        'GET /api/test-500 (para probar errores 500)'
      ]
    }
  };
  res.json(response);
});

// Manejador de rutas no encontradas
app.use((req: Request, res: Response) => {
  const response: IApiResponse = {
    codigo: 404,
    mensaje: 'Ruta no encontrada',
    detalles: `La ruta ${req.originalUrl} no existe`
  };
  res.status(404).json(response);
});

// Manejador de errores global
type ErrorRequestHandler = (err: Error, req: Request, res: Response, next: NextFunction) => void;

const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  console.error('Error no manejado:', err);
  const response: IApiResponse = {
    codigo: 500,
    mensaje: 'Error interno del servidor',
    detalles: process.env.NODE_ENV === 'development' ? err.message : undefined
  };
  res.status(500).json(response);
};

app.use(errorHandler);

// Configuración del puerto
const PORT = process.env.PORT || 8090;

// Iniciar el servidor
const server = app.listen(PORT, () => {
  console.log(`🚀 Servidor escuchando en el puerto ${PORT}`);
  console.log(`🌐 Entorno: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔍 URL de prueba: http://localhost:${PORT}/api/cliente?tipoDocumento=C&numeroDocumento=23445322`);
});

// Manejo de errores no capturados
process.on('unhandledRejection', (reason: Error | any, promise: Promise<any>) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  // Cerrar el servidor de manera ordenada
  server.close(() => process.exit(1));
});

export default app;
