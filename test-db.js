import pg from 'pg'

const { Client } = pg

const client = new Client({
  host: 'localhost',
  port: 5436,
  user: 'postgres',
  password: 'postgres',
  database: 'smart_ai',
})

client.connect()
  .then(() => {
    console.log('DB CONNECTED')
    return client.end()
  })
  .catch(err => {
    console.error(err)
  })