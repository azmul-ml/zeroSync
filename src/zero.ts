import { Zero } from '@rocicorp/zero';
import { schema } from './db/schema';

export const zero = new Zero({
  server: 'http://127.0.0.1:4848',
  userID: '1',
  schema,
  kvStore: 'idb', // IndexedDB for persistence
  // Note: For production, you'll need to run Zero server separately
  // and configure it to connect to your PostgreSQL database
});
