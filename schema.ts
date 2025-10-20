import { ANYONE_CAN, definePermissions } from '@rocicorp/zero';
import { schema } from './src/db/schema';

// Export permissions for Zero using definePermissions
export const permissions = definePermissions(schema, () => ({
  products: {
    row: {
      select: ANYONE_CAN,
      insert: ANYONE_CAN,
      update: {
        preMutation: ANYONE_CAN,
        postMutation: ANYONE_CAN,
      },
      delete: ANYONE_CAN,
    },
  },
  users: {
    row: {
      select: ANYONE_CAN,
      insert: ANYONE_CAN,
      update: {
        preMutation: ANYONE_CAN,
        postMutation: ANYONE_CAN,
      },
      delete: ANYONE_CAN,
    },
  },
}));

// Re-export schema and types
export { schema, type Schema } from './src/db/schema';
