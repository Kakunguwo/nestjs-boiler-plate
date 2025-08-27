# NestJS Boilerplate Template

A modern, pre-configured NestJS boilerplate for building scalable and secure backend applications. This template includes TypeScript, MongoDB with Mongoose, JWT authentication, rate limiting, Swagger API documentation, and robust testing and linting setups.

## ✨ Features

- 🚀 **NestJS 11** - Structured and scalable Node.js framework
- 🦾 **TypeScript** - Type-safe development
- 🗄️ **MongoDB with Mongoose** - Flexible NoSQL database integration
- 🔐 **JWT Authentication** - Secure user authentication with `@nestjs/jwt`
- 🛑 **Rate Limiting** - API protection using `@nestjs/throttler`
- 📜 **Swagger Documentation** - Auto-generated API docs with `@nestjs/swagger`
- 🛡️ **Security** - Helmet for HTTP headers and cookie-parser for secure cookies
- 📏 **ESLint & Prettier** - Code quality and consistent formatting
- 🧪 **Jest Testing** - Unit and end-to-end testing with coverage
- ⚙️ **Configuration Management** - Environment variables with `@nestjs/config`

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- MongoDB instance (local or cloud, e.g., MongoDB Atlas)
- npm, yarn, or pnpm package manager

### Installation

1. Clone or download this repository
2. Install dependencies:

   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. Configure environment variables:
   - Create a `.env` file based on `.env.example`
   - Add your MongoDB connection string, JWT secret, and other settings

4. Start the development server:

   ```bash
   npm run start:dev
   # or
   yarn start:dev
   # or
   pnpm start:dev
   ```

5. Access the API at `http://localhost:3000` and Swagger docs at `http://localhost:3000/api`

## 📁 Project Structure

```
├── src/
│   ├── common/       # Shared utilities, decorators, and filters
│   ├── modules/     # Feature modules (e.g., auth, users)
│   ├── main.ts      # Application entry point
│   └── app.module.ts # Root module
├── test/            # Jest test files
├── .env.example     # Example environment variables
├── .eslintrc.js     # ESLint configuration
├── .prettierrc      # Prettier configuration
├── nest-cli.json    # Nest CLI configuration
└── package.json     # Dependencies and scripts
```

## 🛠 Available Scripts

- `npm run start` - Start the server
- `npm run start:dev` - Start with watch mode for development
- `npm run start:prod` - Run the production build
- `npm run build` - Build the application for production
- `npm run lint` - Run ESLint to fix code issues
- `npm run format` - Format code with Prettier
- `npm run test` - Run unit tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:cov` - Run tests with coverage report
- `npm run test:e2e` - Run end-to-end tests

## 📦 Customization

### Adding Modules

Generate new modules using the Nest CLI:

```bash
npx nest generate module <module-name>
```

### Database Configuration

Update MongoDB settings in `src/app.module.ts` or `.env` for your database connection.

### Authentication

Customize JWT settings and auth logic in the `auth` module (if implemented) or add your own.

### API Documentation

Swagger is pre-configured. Access at `/api` or modify in `src/main.ts`.

### Security

Adjust Helmet or rate-limiting settings in `src/main.ts` or the `throttler` module.

## 🚀 Deployment

1. Build for production:

   ```bash
   npm run build
   ```

2. Start the production server:

   ```bash
   npm run start:prod
   ```

3. Deploy to platforms like Heroku, AWS, or Render. Ensure `.env` variables are set in the hosting environment.

## 📄 License

This project is unlicensed (`UNLICENSED`).