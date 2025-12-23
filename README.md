# Cloudflare Next.js Sudoku

![Sudoku Screenshot](doc/imgs/00_screenshot.png)

*This project was originally built with VIBE code using Antigravity and Cline.*

A **Next.js** Sudoku web application designed to run on **Cloudflare Workers** using the OpenNext framework. This project demonstrates how to build a modern React/Next.js app and deploy it server‑less on Cloudflare's edge network.

## Features

- Fully functional Sudoku game built with React and TypeScript.
- Server‑side rendering (SSR) and edge caching via Cloudflare Workers.
- Zero‑configuration deployment with `wrangler`.
- Preview locally with the same environment as production.
- Middleware for domain restriction.

## Prerequisites

| Tool | Minimum Version |
|------|-----------------|
| Node.js | 18.x |
| npm (or Yarn) | 9.x |
| Cloudflare CLI (`wrangler`) | 3.x |
| Git | any recent version |

You also need a Cloudflare account and a **Workers** namespace (or a free account).

## Getting Started

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/cloudflare-nextjs-sudoku.git
   cd cloudflare-nextjs-sudoku
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure Cloudflare credentials**

   If you haven’t logged in with `wrangler` yet:

   ```bash
   npx wrangler login
   ```

   This will open a browser window to authorize the CLI.

4. **Set up the `wrangler.toml` (already provided)**

   The repository includes a `wrangler.toml` (or `wrangler.jsonc`) that defines the Worker name, compatibility flags, and the build command. Adjust the `name` field if you want a custom sub‑domain.

## Local Development & Preview

The project uses **OpenNext** to run Next.js on Cloudflare Workers locally.

```bash
# Start a development server that mimics the Worker environment
npm run dev
```

- The app will be available at `http://localhost:3000`.
- Any changes you make will hot‑reload.

### Preview on a temporary Worker

You can also preview the exact Worker environment without publishing:

```bash
npx wrangler dev
```

This spins up a local Worker that proxies requests to the Next.js build, letting you test edge‑specific behavior (e.g., headers, caching).

## Building for Production

```bash
npm run build
```

This command compiles the Next.js app and prepares the Worker assets.

## Deploying to Cloudflare Workers

1. **Publish the Worker**

   ```bash
   npx wrangler publish
   ```

   After a successful publish, Cloudflare will assign a URL like `https://<your-worker>.workers.dev`. You can also bind a custom domain in the Cloudflare dashboard.

2. **Verify the deployment**

   Open the provided URL in a browser. The Sudoku app should load and function exactly as it did locally.

## Customizing the Deployment

### Middleware for Domain Restriction

The middleware (`src/middleware.ts`) restricts access to the allowed domain. Below is the core logic (line numbers shown):

```ts
1 import { NextRequest, NextResponse } from 'next/server';
3 export function middleware(request: NextRequest) {
4     const host = request.headers.get('host');
8     if (!host) {
9         return new NextResponse('Access denied - No host header', { status: 403 });
15     }
19     const allowedDomains = ['sudoku.<domain-name>.<tld>'];
24     const isExactMatch = allowedDomains.includes(host);
27     const isLocalhost = host === 'localhost' ||
28                        host.startsWith('localhost:') ||
29                        host.startsWith('127.0.0.1');
35     const shouldAllow = isExactMatch || isLocalhost;
37     if (!shouldAllow) {
38         return new NextResponse('Access denied - Unauthorized domain', { status: 403 });
47     }
48     return NextResponse.next();
49 }
```

This concise snippet shows how the middleware validates the `Host` header and blocks unauthorized domains.

- **Environment variables**: Add any needed variables to `wrangler.toml` under the `[vars]` section. They will be available in your Next.js code via `process.env.YOUR_VAR`.
- **Routes & Workers KV**: Extend `wrangler.toml` to include KV namespaces, durable objects, or custom routes.

## Troubleshooting

- **Build failures**: Ensure you’re using the Node version specified in `.nvmrc` (if present) and that all dependencies are up‑to‑date.
- **Authentication errors**: Run `npx wrangler login` again to refresh your token.
- **Worker not responding**: Check the Cloudflare dashboard for logs or use `wrangler tail` to stream logs in real time.

## License

This project is licensed under the MIT License.

---

Happy coding! 🚀
