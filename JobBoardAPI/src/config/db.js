import knexLib from 'knex';
import knexConfig from '../knexfile.js';
const knex = knexLib({
  client: knexConfig.client,
  connection: knexConfig.connection,
  migrations: knexConfig.migrations
});
export default knex;
