import { Request, Response, NextFunction } from 'express';

export interface ICliente {
  tipoDocumento: 'C' | 'P';
  numeroDocumento: string;
  primerNombre: string;
  segundoNombre: string;
  primerApellido: string;
  segundoApellido: string;
  telefono: string;
  direccion: string;
  ciudadResidencia: string;
}

export interface IApiResponse<T = any> {
  codigo: number;
  mensaje: string;
  datos?: T;
  errores?: Array<{
    msg: string;
    param?: string;
    location?: string;
    value?: any;
  }>;
  detalles?: string;
}

export type RequestHandler = (req: Request, res: Response, next: NextFunction) => Promise<void> | void;
