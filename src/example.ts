import 'dotenv/config';
import { eq } from 'drizzle-orm';
import { db } from './db/index';
import { usersTable } from './db/schema';

async function main() {
  // Create a new user
  const user: typeof usersTable.$inferInsert = {
    name: 'John Doe',
    age: 30,
    email: 'john@example.com',
  };

  await db.insert(usersTable).values(user);
  console.log('New user created!');

  // Read all users
  const users = await db.select().from(usersTable);
  console.log('Getting all users from the database: ', users);
  /*
  const users: {
    id: number;
    name: string;
    age: number;
    email: string;
  }[]
  */

  // Update user
  await db
    .update(usersTable)
    .set({
      age: 31,
    })
    .where(eq(usersTable.email, user.email));
  console.log('User info updated!');

  // Delete user
  await db.delete(usersTable).where(eq(usersTable.email, user.email));
  console.log('User deleted!');
}

main().catch(console.error);
