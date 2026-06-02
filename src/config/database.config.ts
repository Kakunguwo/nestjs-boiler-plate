import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export const getDatabaseConfig = (config: ConfigService): TypeOrmModuleOptions => {
  const type = config.get<string>('DB_TYPE', 'postgres');
  const isDev = config.get<string>('NODE_ENV') !== 'production';

  const base = {
    autoLoadEntities: true,
    synchronize: isDev,
    logging: isDev,
  };

  switch (type) {
    case 'sqlite':
      return {
        type: 'sqlite',
        database: config.get<string>('DB_NAME', 'app.db'),
        ...base,
      };

    case 'mysql':
    case 'mariadb':
      return {
        type: type as 'mysql' | 'mariadb',
        host: config.get<string>('DB_HOST', 'localhost'),
        port: config.get<number>('DB_PORT', 3306),
        username: config.get<string>('DB_USERNAME'),
        password: config.get<string>('DB_PASSWORD'),
        database: config.get<string>('DB_NAME'),
        ...base,
      };

    case 'mssql':
      return {
        type: 'mssql',
        host: config.get<string>('DB_HOST', 'localhost'),
        port: config.get<number>('DB_PORT', 1433),
        username: config.get<string>('DB_USERNAME'),
        password: config.get<string>('DB_PASSWORD'),
        database: config.get<string>('DB_NAME'),
        options: { encrypt: true, trustServerCertificate: true },
        ...base,
      };

    default: // postgres
      return {
        type: 'postgres',
        host: config.get<string>('DB_HOST', 'localhost'),
        port: config.get<number>('DB_PORT', 5432),
        username: config.get<string>('DB_USERNAME'),
        password: config.get<string>('DB_PASSWORD'),
        database: config.get<string>('DB_NAME'),
        ssl: config.get<string>('DB_SSL') === 'true' ? { rejectUnauthorized: false } : false,
        ...base,
      };
  }
};
