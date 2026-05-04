require("dotenv").config();
const pool = require("./config.js/db");

async function seed() {
  try {
    console.log("Iniciando seed de la base de datos...\n");

    // Crear tablas
    console.log("Creando tablas...");
    await pool.query(`
      CREATE TABLE IF NOT EXISTS generos (
        id SERIAL PRIMARY KEY,
        nombre VARCHAR(50) UNIQUE NOT NULL,
        slug VARCHAR(50) UNIQUE NOT NULL
      )
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS directores (
        id SERIAL PRIMARY KEY,
        nombre VARCHAR(100) NOT NULL,
        nacionalidad VARCHAR(50),
        fecha_nac DATE
      )
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS peliculas (
        id SERIAL PRIMARY KEY,
        titulo VARCHAR(255) NOT NULL,
        anio INTEGER NOT NULL CHECK (anio >= 1888 AND anio <= 2100),
        nota DECIMAL(3,1) CHECK (nota >= 0 AND nota <= 10),
        director_id INTEGER REFERENCES directores(id) ON DELETE SET NULL,
        genero_id INTEGER REFERENCES generos(id) ON DELETE SET NULL,
        created_at TIMESTAMPTZ DEFAULT NOW()
      )
    `);

    await pool.query(`
      CREATE INDEX IF NOT EXISTS idx_peliculas_director ON peliculas(director_id)
    `);

    await pool.query(`
      CREATE INDEX IF NOT EXISTS idx_peliculas_genero ON peliculas(genero_id)
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS resenas (
        id SERIAL PRIMARY KEY,
        pelicula_id INTEGER NOT NULL REFERENCES peliculas(id) ON DELETE CASCADE,
        autor VARCHAR(100) NOT NULL,
        texto TEXT NOT NULL,
        puntuacion INTEGER NOT NULL CHECK (puntuacion >= 1 AND puntuacion <= 10),
        created_at TIMESTAMPTZ DEFAULT NOW()
      )
    `);

    console.log("Tablas creadas correctamente\n");

    // Insertar géneros
    console.log("Insertando géneros...");
    await pool.query(`
      INSERT INTO generos (nombre, slug) VALUES
        ('Ciencia Ficción', 'ciencia-ficcion'),
        ('Crimen', 'crimen'),
        ('Fantasía', 'fantasia'),
        ('Thriller', 'thriller'),
        ('Drama', 'drama')
      ON CONFLICT (nombre) DO NOTHING
    `);
    console.log("Géneros insertados\n");

    // Insertar directores
    console.log("Insertando directores...");
    await pool.query(`
      INSERT INTO directores (nombre, nacionalidad, fecha_nac) VALUES
        ('Christopher Nolan', 'Británico', '1970-07-30'),
        ('Quentin Tarantino', 'Estadounidense', '1963-03-27'),
        ('Peter Jackson', 'Neozelandés', '1961-10-31'),
        ('Denis Villeneuve', 'Canadiense', '1967-10-03')
      ON CONFLICT DO NOTHING
    `);
    console.log("Directores insertados\n");

    // Insertar películas
    console.log("Insertando películas...");
    await pool.query(`
      INSERT INTO peliculas (titulo, anio, nota, director_id, genero_id) VALUES
        ('Inception', 2010, 8.8, 1, 1),
        ('The Dark Knight', 2008, 9.0, 1, 4),
        ('Pulp Fiction', 1994, 8.9, 2, 2),
        ('Inglourious Basterds', 2009, 8.3, 2, 2),
        ('El Señor de los Anillos', 2001, 8.8, 3, 3),
        ('Blade Runner 2049', 2017, 8.0, 4, 1),
        ('Dune', 2021, 8.1, 4, 1)
      ON CONFLICT DO NOTHING
    `);
    console.log("Películas insertadas\n");

    // Insertar reseñas
    console.log("Insertando reseñas...");
    await pool.query(`
      INSERT INTO resenas (pelicula_id, autor, texto, puntuacion) VALUES
        (1, 'María García', 'Una obra maestra del cine moderno', 10),
        (1, 'Carlos López', 'Confusa al principio pero brillante', 8),
        (2, 'Ana Martínez', 'El mejor superhéroe del cine', 10),
        (3, 'Luis Fernández', 'Clásico imprescindible', 9),
        (6, 'Carmen Ruiz', 'Visualmente impresionante', 8)
      ON CONFLICT DO NOTHING
    `);
    console.log("Reseñas insertadas\n");

    console.log("Base de datos inicializada correctamente!");

    // Mostrar resumen
    const { rows: totalPeliculas } = await pool.query(
      "SELECT COUNT(*) FROM peliculas"
    );
    const { rows: totalGeneros } = await pool.query(
      "SELECT COUNT(*) FROM generos"
    );
    const { rows: totalDirectores } = await pool.query(
      "SELECT COUNT(*) FROM directores"
    );
    const { rows: totalResenas } = await pool.query(
      "SELECT COUNT(*) FROM resenas"
    );

    console.log("\nResumen:");
    console.log(`   - Películas: ${totalPeliculas[0].count}`);
    console.log(`   - Géneros: ${totalGeneros[0].count}`);
    console.log(`   - Directores: ${totalDirectores[0].count}`);
    console.log(`   - Reseñas: ${totalResenas[0].count}\n`);

    process.exit(0);
  } catch (error) {
    console.error("Error en seed:", error.message);
    process.exit(1);
  }
}

seed();
