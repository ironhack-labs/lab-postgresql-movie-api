const { Pool } = require("pg");

// La DATABASE_URL tiene el formato: postgresql://usuario:contraseña@host:puerto/base_datos
// Pool de postgres puede parsearlo directamente
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  // Configuracion del pool de conexiones
  max: 10, // Maximo de conexiones simultaneas permitidas
  idleTimeoutMillis: 30000, // Tiempo en ms antes de cerrar una conexion inactiva (30 segundos)
  connectionTimeoutMillis: 2000, // Tiempo maximo para establecer conexion (2 segundos)
});

// Verificar que la conexion a la BD funciona al iniciar el servidor
pool.connect((err, client, release) => {
  if (err) {
    // Si hay error, mostrar el mensaje y cerrar el servidor
    console.error("Error al conectar a PostgreSQL:", err.message);
    process.exit(1);
  }
  release(); // Liberar la conexion de prueba
  console.log("Conectado a PostgreSQL - Base de datos activa");
});

module.exports = pool;
