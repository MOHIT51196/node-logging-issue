# Node console.log Latency Issue

A simple Node.js Express API server with SQLite database, designed to demonstrate and test console logging latency impacts on performance.

## Quick Start

### Prerequisites
- Node.js 20+ 
- npm

### Installation

```bash
npm install
```

### Running the Server

```bash
npm start
```

The server will start on `http://localhost:8080` (or the port specified in `PORT` environment variable).

**Pre bootup logic:** Database initializes and seeds 10,000 product records automatically if `test.db` doesn't exist.

### API Endpoints

- `GET /products` - Fetch all products
- `GET /products/:id` - Fetch a specific product by ID

## Load Testing

### Local Testing

1. **Start the server** (in one terminal):
   ```bash
   npm start
   ```

2. **Run load test** (in another terminal):
   ```bash
   npx loadtest -n 2000 -c 100 --rps 20 http://localhost:8080/products
   ```

**What this does:**
- `-n 2000` - Sends 2000 total requests
- `-c 100` - Uses 100 concurrent connections
- `--rps 20` - Limits to 20 requests per second
- Tests the `/products` endpoint

### GitHub Actions Testing

You can also run load tests automatically using GitHub Actions! 

**How to use:**
1. Push your code to GitHub
2. Go to the **Actions** tab in your repository
3. Select **Load Test** workflow
4. Click **Run workflow** button
5. Watch it run

The workflow will:
- Install dependencies
- Start the server
- Wait for it to be ready
- Run the same load test (2000 requests, 100 concurrent, 20 RPS)
- Clean up automatically

**Testing locally with `act`:**
If you have [act](https://github.com/nektos/act) installed, you can test the workflow locally:
```bash
act workflow_dispatch
```

## Notes

- Database file (`test.db`) is created automatically and ignored by git
- Server gracefully handles shutdown (cleans up database on SIGINT/SIGTERM)
- Load test results show latency metrics and request statistics

