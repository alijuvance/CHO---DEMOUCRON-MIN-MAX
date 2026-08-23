import { DataSource } from 'typeorm';
import { Project } from './project/project.entity';
import { Task } from './task/task.entity';
import { Dependency } from './dependency/dependency.entity';
import * as dotenv from 'dotenv';

dotenv.config();

export const AppDataSource = new DataSource({
  type: (process.env.DATABASE_TYPE as any) || 'better-sqlite3',
  host: process.env.DATABASE_HOST || 'localhost',
  port: parseInt(process.env.DATABASE_PORT || '5432', 10),
  username: process.env.DATABASE_USER || 'root',
  password: process.env.DATABASE_PASSWORD || 'password',
  database: process.env.DATABASE_TYPE === 'postgres' ? (process.env.DATABASE_NAME || 'demoucron_db') : 'database.sqlite',
  synchronize: false, // Migrations are used instead
  logging: true,
  entities: [Project, Task, Dependency],
  migrations: [__dirname + '/migrations/*.{ts,js}'],
  subscribers: [],
});
