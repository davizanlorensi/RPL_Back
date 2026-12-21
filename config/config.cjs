module.exports = {
  "development": {
    "username": "postgres",
    "password": "balala10",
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
    "dialect": "postgres"
  },
  "production": {
    "username": process.env.DB_USER,
    "password": process.env.DB_PASSWORD,
    "database": process.env.DB_KEY,
    "host": process.env.DB_SERVER,
    "port": process.env.DB_PORT,
    "dialect": "postgres"
  }
}
