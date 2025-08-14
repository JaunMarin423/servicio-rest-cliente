# 🚀 Servicio REST de Consulta de Cliente

Este es un servicio REST desarrollado con TypeScript, Node.js y Express que permite consultar información básica de clientes siguiendo las mejores prácticas de desarrollo.

## 🛠️ Requisitos

- Node.js v16 o superior (recomendado)
- npm v7 o superior
- TypeScript v4.5 o superior

## 🚀 Instalación

1. Clonar el repositorio
2. Instalar dependencias:
   ```bash
   npm install
   ```
3. Instalar dependencias de desarrollo (si no se instalaron automáticamente):
   ```bash
   npm install --save-dev typescript @types/node @types/express ts-node-dev
   ```

## ⚙️ Configuración

El proyecto incluye un archivo `tsconfig.json` con la configuración recomendada para TypeScript. No es necesario modificarlo para el desarrollo local.

## 🏃 Ejecución

### Modo desarrollo
```bash
npm run dev
```

### Compilar para producción
```bash
npm run build
```

### Iniciar en producción
```bash
npm start
```

El servicio estará disponible en: `http://localhost:8090`

## 📚 Documentación de la API

### Consultar información de un cliente
```
GET /api/cliente?tipoDocumento=C&numeroDocumento=23445322
```

#### Parámetros de consulta

| Parámetro      | Tipo   | Requerido | Valores válidos | Descripción                     |
|----------------|--------|-----------|-----------------|---------------------------------|
| tipoDocumento  | string | Sí        | C, P            | C: Cédula, P: Pasaporte         |
| numeroDocumento| string | Sí        | Cualquier cadena| Número de documento del cliente |

#### Respuestas

##### 200 OK - Cliente encontrado
```json
{
  "codigo": 200,
  "mensaje": "Cliente encontrado",
  "datos": {
    "primerNombre": "Juan",
    "segundoNombre": "Pablo",
    "primerApellido": "Pérez",
    "segundoApellido": "Gómez",
    "telefono": "3001234567",
    "direccion": "Calle 123 #45-67",
    "ciudadResidencia": "Bogotá D.C."
  }
}
```

##### 400 Bad Request - Validación fallida
```json
{
  "codigo": 400,
  "mensaje": "Error en la validación de datos",
  "errores": [
    {
      "msg": "El tipo de documento debe ser C (cédula) o P (pasaporte)",
      "param": "tipoDocumento",
      "location": "query"
    }
  ]
}
```

##### 404 Not Found - Cliente no encontrado
```json
{
  "codigo": 404,
  "mensaje": "Cliente no encontrado",
  "detalles": "No se encontró ningún cliente con los datos proporcionados"
}
```

##### 500 Internal Server Error
```json
{
  "codigo": 500,
  "mensaje": "Error interno del servidor",
  "detalles": "Mensaje de error detallado (solo en desarrollo)"
}
```

## 🧪 Pruebas

### Pruebas manuales con cURL

#### Consulta exitosa
```bash
curl "http://localhost:8090/api/cliente?tipoDocumento=C&numeroDocumento=23445322"
```

#### Error de validación
```bash
curl "http://localhost:8090/api/cliente?tipoDocumento=X&numeroDocumento=123"
```

#### Forzar error 500 (solo para pruebas)
```bash
curl "http://localhost:8090/api/test-500"
```

## 🏗️ Estructura del Proyecto

```
src/
├── controllers/           # Controladores de la aplicación
│   └── clienteController.ts
├── routes/               # Definición de rutas
│   └── clienteRoutes.ts
├── types/                # Definiciones de tipos TypeScript
│   └── index.ts
├── server.ts             # Punto de entrada de la aplicación
└── tests/                # Pruebas (pendiente de implementar)
```

## 🚀 Inicio Rápido

### Proyecto Java (Spring Boot)

#### Ubicación del JAR
El archivo JAR ejecutable se encuentra en:
```
Servicio REST Java/cliente-service-clean/target/cliente-service-0.0.1-SNAPSHOT.jar
```

#### Ejecutar la Aplicación Java
1. Asegúrate de tener Java 11 o superior instalado
2. Navega al directorio del proyecto:
   ```bash
   cd "Servicio REST Java/cliente-service-clean"
   ```
3. Ejecuta la aplicación:
   ```bash
   # Opción 1: Usando Maven
   mvn spring-boot:run
   
   # Opción 2: Usando el JAR generado
   java -jar target/cliente-service-0.0.1-SNAPSHOT.jar
   ```
4. La aplicación estará disponible en: http://localhost:8090

### Proyecto Node.js (TypeScript/JavaScript)

#### Requisitos Previos
- Node.js v14 o superior
- npm o yarn

#### Ejecutar la Aplicación Node.js
1. Navega al directorio raíz del proyecto:
   ```bash
   cd "ruta/al/del/proyecto"
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Inicia la aplicación:
   ```bash
   # Modo desarrollo (con recarga en caliente)
   npm run dev
   
   # O para producción
   npm run build
   npm start
   ```
4. La aplicación estará disponible en: http://localhost:8090

## 📦 Dependencias Principales

### Java (Spring Boot)
- **Spring Boot**: Framework para aplicaciones Java
- **Lombok**: Reducción de código boilerplate
- **Spring Web**: Para construir APIs REST
- **Spring Validation**: Validación de datos

### Node.js
- **express**: Framework web para Node.js
- **typescript**: Lenguaje de programación tipado
- **express-validator**: Validación de datos de entrada
- **helmet**: Seguridad HTTP
- **morgan**: Logging de peticiones HTTP
- **cors**: Soporte para CORS
- **express-rate-limit**: Limitación de tasa de peticiones

## 📝 Notas

- Los datos de respuesta están mockeados y solo retornan información para el cliente con cédula 23445322.
- En producción, asegúrese de configurar las variables de entorno adecuadamente.
- Se recomienda implementar un sistema de logging más robusto para entornos de producción.

## 📋 Lecciones Aprendidas

### Desafíos Encontrados

#### Problemas con Java/Spring Boot
1. **Configuración Inicial de Spring Boot**
   - Se presentaron problemas de compatibilidad con Java 23 y Spring Boot 3.2.0
   - **Solución**: Se optó por usar Java 11 con Spring Boot 2.7.14 para mayor estabilidad

2. **Gestión de Memoria en Pruebas**
   - Fallos en las pruebas por consumo excesivo de memoria
   - **Solución**: Se configuró Maven para usar un límite de memoria más bajo con `MAVEN_OPTS=-Xmx256m`

3. **Manejo de Excepciones**
   - Dificultad en el manejo consistente de códigos de error HTTP
   - **Solución**: Se implementó un manejador global de excepciones con `@ControllerAdvice`

#### Problemas con Node.js/TypeScript
1. **Configuración de TypeScript**
   - Dificultad inicial con la configuración de rutas y módulos
   - **Solución**: Se estandarizó la configuración de rutas absolutas en `tsconfig.json`

2. **Pruebas Unitarias**
   - Complejidad para mockear objetos de petición/respuesta de Express
   - **Solución**: Se crearon utilidades de prueba reutilizables en `test-utils.ts`

### Facilidades Implementadas

1. **Estructura Modular**
   - Separación clara de responsabilidades (controladores, rutas, servicios)
   - Configuración centralizada

2. **Validación de Entrada**
   - Uso de `express-validator` en Node.js
   - Validaciones con anotaciones en Spring Boot

3. **Documentación**
   - README detallado con instrucciones de instalación y uso
   - Código documentado siguiendo estándares

4. **Seguridad Básica**
   - Middlewares de seguridad (helmet, rate limiting)
   - Manejo seguro de errores

## 📄 Licencia ISC.
