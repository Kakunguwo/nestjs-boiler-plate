# NestJS Boilerplate

A production-ready NestJS boilerplate for building scalable, secure REST APIs. Comes with multi-database support via TypeORM, JWT authentication, role-based access control, rate limiting, Swagger docs, and a clean module structure ready to extend.

---

## Features

- **NestJS 11** — structured, opinionated Node.js framework
- **TypeORM** — database-agnostic ORM supporting PostgreSQL, MySQL, MariaDB, SQLite, and MSSQL
- **JWT Authentication** — guard-based auth with public route opt-out via `@Public()`
- **Role-based Access Control** — `@Roles()` and `@Permissions()` decorators with a built-in `RolesGuard`
- **Rate Limiting** — API protection via `@nestjs/throttler` (100 req / 60 s by default)
- **Swagger** — auto-generated docs at `/api/docs` with bearer auth support
- **Helmet + Cookie Parser** — secure HTTP headers and cookie handling out of the box
- **Validation** — `class-validator` + `class-transformer` with global `ValidationPipe`
- **Standardised responses** — `ResponseHandler` utility for consistent JSON envelopes
- **ESLint + Prettier** — enforced code quality and formatting
- **Jest** — unit and e2e test scaffolding with coverage

---

## Quick Start

### Prerequisites

- Node.js 18+
- A running database (see [Database Setup](#database-setup))

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

Edit `.env` with your values (database credentials, JWT secret, etc.).

### 3. Start the dev server

```bash
npm run dev
```

| URL | Description |
|-----|-------------|
| `http://localhost:3000/api/v1` | API base |
| `http://localhost:3000/api/docs` | Swagger UI |
| `http://localhost:3000/api/v1/healthcheck` | Health check |

---

## Database Setup

The database driver is selected with the `DB_TYPE` environment variable. Only `pg` is bundled by default — install the driver for your chosen database.

| `DB_TYPE` | Database | Install command |
|-----------|----------|----------------|
| `postgres` (default) | PostgreSQL | *(bundled — `pg` already installed)* |
| `mysql` | MySQL | `npm install mysql2` |
| `mariadb` | MariaDB | `npm install mysql2` |
| `sqlite` | SQLite | `npm install better-sqlite3` |
| `mssql` | SQL Server | `npm install mssql` |

### PostgreSQL example `.env`

```env
DB_TYPE=postgres
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=secret
DB_NAME=myapp
DB_SSL=false
```

### SQLite example `.env` (zero setup, great for local dev)

```env
DB_TYPE=sqlite
DB_NAME=app.db
```

### MySQL example `.env`

```env
DB_TYPE=mysql
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=secret
DB_NAME=myapp
```

> **Schema sync** — `synchronize: true` is enabled automatically when `NODE_ENV` is not `production`. For production, use TypeORM migrations.

---

## Environment Variables

Copy `.env.example` to `.env` and fill in the values.

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3000` | HTTP port |
| `NODE_ENV` | `development` | Environment (`development` \| `production`) |
| `CLIENT_URL` | `*` | CORS allowed origin |
| `JWT_SECRET` | — | **Required.** Secret used to sign JWTs |
| `JWT_EXPIRES_IN` | `7d` | JWT expiry (e.g. `1h`, `7d`, `30d`) |
| `DB_TYPE` | `postgres` | Database driver (see table above) |
| `DB_HOST` | `localhost` | Database host |
| `DB_PORT` | `5432` | Database port |
| `DB_USERNAME` | — | Database user |
| `DB_PASSWORD` | — | Database password |
| `DB_NAME` | — | Database / schema name |
| `DB_SSL` | `false` | Set `true` for TLS (cloud databases) |

---

## Project Structure

```
src/
├── auth/
│   ├── decorators/
│   │   └── public.decorators.ts   # @Public() — skip auth guard
│   ├── dto/
│   │   ├── register.dto.ts
│   │   ├── login.dto.ts
│   │   └── update-auth.dto.ts
│   ├── auth.controller.ts         # POST /auth/register  POST /auth/login  GET /auth/me
│   ├── auth.guard.ts              # Global JWT guard
│   ├── auth.module.ts
│   └── auth.service.ts
├── config/
│   └── database.config.ts         # TypeORM factory — reads DB_TYPE and builds config
├── database/
│   └── database.module.ts         # Wires TypeOrmModule.forRootAsync
├── lib/
│   └── common/
│       └── responseDto.ts         # ResponseHandler + ResponseDto
├── roles/
│   ├── permissions.enum.ts        # Permission enum (Create, Read, Update, Delete)
│   ├── roles.decorators.ts        # @Roles()  @Permissions()
│   ├── roles.enum.ts              # Role enum (User, Admin, SuperAdmin)
│   └── roles.guard.ts             # RolesGuard
├── users/
│   ├── entities/
│   │   └── user.entity.ts         # TypeORM User entity
│   ├── users.module.ts
│   └── users.service.ts
├── app.controller.ts              # GET /healthcheck
├── app.module.ts
├── app.service.ts
└── main.ts
```

---

## Auth Endpoints

All routes are protected by the global `AuthGuard` unless decorated with `@Public()`.

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `POST` | `/api/v1/auth/register` | Public | Register a new user |
| `POST` | `/api/v1/auth/login` | Public | Login and receive a JWT |
| `GET` | `/api/v1/auth/me` | Bearer | Get the authenticated user's profile |
| `GET` | `/api/v1/healthcheck` | Public | API health check |

### Register

```http
POST /api/v1/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

### Login

```http
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

Response:

```json
{
  "message": "Login successful",
  "data": {
    "user": { "id": "...", "email": "...", "role": "user", ... },
    "token": "<jwt>"
  },
  "statusCode": 200,
  "success": true
}
```

---

## Adding a Feature Module

```bash
# Generate a module, service, and controller
npx nest generate module products
npx nest generate service products
npx nest generate controller products
```

Then create an entity, register it, and inject the repository:

```typescript
// products/entities/product.entity.ts
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;
}
```

```typescript
// products/products.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './entities/product.entity';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Product])],
  providers: [ProductsService],
  controllers: [ProductsController],
})
export class ProductsModule {}
```

```typescript
// products/products.service.ts
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly repo: Repository<Product>,
  ) {}
}
```

Register `ProductsModule` in `AppModule`.

---

## Role-Based Access Control

Use `@Roles()` and `RolesGuard` to restrict endpoints:

```typescript
import { Roles } from 'src/roles/roles.decorators';
import { RolesGuard } from 'src/roles/roles.guard';
import { Role } from 'src/roles/roles.enum';

@UseGuards(RolesGuard)
@Roles(Role.Admin)
@Get('admin-only')
adminRoute() { ... }
```

Available roles: `Role.User`, `Role.Admin`, `Role.SuperAdmin`

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start with file watching (development) |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm run start:prod` | Run the compiled production build |
| `npm run lint` | ESLint with auto-fix |
| `npm run format` | Prettier formatting |
| `npm run test` | Unit tests |
| `npm run test:watch` | Unit tests in watch mode |
| `npm run test:cov` | Unit tests with coverage report |
| `npm run test:e2e` | End-to-end tests |

---

## Deployment

1. Set `NODE_ENV=production` in your hosting environment — this disables `synchronize` and query logging. Use TypeORM migrations for schema changes in production.
2. Set a strong `JWT_SECRET` (32+ random characters).
3. Set `DB_SSL=true` if your cloud database requires TLS.
4. Build and start:

```bash
npm run build
npm run start:prod
```

Works out of the box on **Railway**, **Render**, **Heroku**, **Fly.io**, **AWS ECS**, and any platform that supports Node.js.

---

## License

UNLICENSED
