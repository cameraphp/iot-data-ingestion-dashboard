📊 IoT Data Ingestion Dashboard: De la Telemetría a la Visualización Web

📋 Descripción del Proyecto

Este proyecto es una solución de extremo a extremo que simula la ingesta de datos de un dispositivo de Internet de las Cosas (IoT) y los presenta en un panel de control web en tiempo real.
Demuestra la capacidad de construir una arquitectura completa para la telemetría, incluyendo la recepción de datos a través de una API, su almacenamiento en una base de datos relacional y su visualización dinámica en un dashboard moderno.

💡 Arquitectura y Flujo de Datos

El proyecto se centra en el siguiente flujo de datos:
Dispositivo (Simulado): Un script simula un dispositivo Arduino o sensor que envía datos (ej. temperatura, humedad, nivel de batería) a intervalos regulares.
API de Ingesta: Un servicio Node.js (o PHP) expone un endpoint RESTful simple (/api/data) para recibir los datos vía HTTP POST.
Almacenamiento: Los datos se validan y se almacenan en una base de datos PostgreSQL/MySQL.
Dashboard: Una aplicación React consulta la API para obtener los datos históricos y los presenta utilizando una librería de gráficos (ej. Chart.js).

🛠️ Pila Tecnológica

| Componente             | Tecnología                                          | Propósito                                                        |
| :--------------------- | :-------------------------------------------------- | :--------------------------------------------------------------- |
| **Simulación**         | `Python` o `Node.js` Script                         | Simula el envío de datos desde un dispositivo IoT (ej. Arduino). |
| **Backend/API**        | `Node.js` + `Express.js` (o `PHP` con un framework) | Recibe y almacena los datos de telemetría.                       |
| **Base de Datos**      | `PostgreSQL` o `MySQL`                              | Almacenamiento de series de tiempo de datos.                     |
| **Frontend/Dashboard** | `React` + `TypeScript` + `Chart.js`                 | Visualización de datos en gráficos dinámicos.                    |


⚙️ Instalación y Ejecución
1. Configuración del Backend y Base de Datos
Configure la base de datos y las variables de entorno (DATABASE_URL).
Ejecute las migraciones para crear la tabla de datos de telemetría.
Inicie el servidor de la API de ingesta.
2. Ejecución del Simulador de Dispositivo
bash
# Ejecutar el script que simula el envío de datos
node simulator/device_simulator.js
# Esto comenzará a enviar datos a la API de ingesta

3. Iniciar el Dashboard
    1) Instale las dependencias del frontend (npm install).
    2) Inicie la aplicación React (npm run dev).


demo
To run the project:

Start Backend:

cd backend
node server.js
Start Simulator:

cd simulator
node device_simulator.js
Start Frontend:

cd frontend
npm run dev
Open http://localhost:5173 to view the dashboard.