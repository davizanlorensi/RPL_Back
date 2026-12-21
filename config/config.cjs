module.exports = {
  "development": {
    "username": "postgres",
    "password": "hope_dev",
    "database": "hope_dev",
    "host": "localhost",
    "dialect": "postgres"
  },
  "test": {
    "username": process.env.DB_USER,
    "password": process.env.DB_PASSWORD,
    "database": process.env.DB_KEY,
    "host": process.env.DB_SERVER,
    "port": process.env.DB_PORT,
    "dialect": "postgres",
    "dialectOptions": {
      "ssl": {
        "require": true,
        "rejectUnauthorized": false // Necessário para certificados autoassinados (Heroku, Render, etc.)
      }
    }
  },
  "production": {
    "username": process.env.DB_USER,
    "password": process.env.DB_PASSWORD,
    "database": process.env.DB_KEY,
    "host": process.env.DB_SERVER,
    "port": process.env.DB_PORT,
    "dialect": "postgres",
    "dialectOptions": {
      "ssl": {
        "require": true,
        "rejectUnauthorized": false // Necessário para certificados autoassinados (Heroku, Render, etc.)
      }
    }
  }
}
