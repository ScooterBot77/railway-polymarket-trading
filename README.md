# Railway Node.js Application

A production-ready Node.js Express application configured for easy deployment on Railway.

## Features

- 🚀 Express.js server with production-ready configuration
- 🔒 Security middleware (Helmet, CORS)
- 📊 Request logging with Morgan
- 🏥 Health check endpoints
- ⚙️ Environment configuration with dotenv
- 🛠️ Railway deployment configuration

## Quick Start

### Local Development

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy the environment variables:
   ```bash
   cp .env.example .env
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Visit `http://localhost:3000`

### Railway Deployment

1. Install Railway CLI:
   ```bash
   npm i -g @railway/cli
   ```

2. Login to Railway:
   ```bash
   railway login
   ```

3. Initialize Railway project:
   ```bash
   railway init
   ```

4. Deploy to Railway:
   ```bash
   railway up
   ```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Welcome message and available endpoints |
| GET | `/health` | Health check with system status |
| GET | `/api` | API information |
| GET | `/api/info` | Detailed application information |

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `NODE_ENV` | Environment mode | `development` |

## Project Structure

```
.
├── server.js          # Main application entry point
├── package.json       # Dependencies and scripts
├── Procfile          # Railway process file
├── railway.json      # Railway configuration
├── .env.example      # Environment variables template
├── .gitignore        # Git ignore rules
└── README.md         # Project documentation
```

## Available Scripts

- `npm start` - Start the production server
- `npm run dev` - Start development server with nodemon
- `npm test` - Run tests (placeholder)

## Production Considerations

- The application uses Helmet for security headers
- CORS is configured for cross-origin requests
- Request logging is enabled for monitoring
- Health check endpoints are available for load balancers
- Environment-based configuration for different deployment stages

## Railway Configuration

The application includes Railway-specific configuration:

- **Procfile**: Defines how to start the application
- **railway.json**: Railway deployment configuration
- **Build process**: Uses NIXPACKS for automatic builds
- **Restart policy**: Automatic restarts on failure

## License

MIT License - feel free to use this template for your projects!