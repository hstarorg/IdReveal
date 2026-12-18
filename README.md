# ID Reveal

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/cloudflare/templates/tree/main/vite-react-template)

<!-- dash-content-start -->

🚀 Supercharge your web development with this powerful stack:

- [**React**](https://react.dev/) - A modern UI library for building interactive interfaces
- [**Vite**](https://vite.dev/) - Lightning-fast build tooling and development server
- [**Hono**](https://hono.dev/) - Ultralight, modern backend framework
- [**Cloudflare Workers**](https://developers.cloudflare.com/workers/) - Edge computing platform for global deployment

### ✨ Key Features

- 🔥 Hot Module Replacement (HMR) for rapid development
- 📦 TypeScript support out of the box
- 🛠️ Oxlint configuration included
- ⚡ Zero-config deployment to Cloudflare's global network
- 🎯 API routes with Hono's elegant routing
- 🔄 Full-stack development setup

Get started in minutes with local development or deploy directly via the Cloudflare dashboard. Perfect for building modern, performant web applications at the edge.

<!-- dash-content-end -->

## Getting Started

To start a new project with this template, run:

```bash
npm create cloudflare@latest -- --template=cloudflare/templates/vite-react-template
```

A live deployment of this template is available at:
[https://react-vite-template.templates.workers.dev](https://react-vite-template.templates.workers.dev)

## Development

Install dependencies:

```bash
pnpm i
```

### Environment Variables

Copy `.dev.vars.example` to `.dev.vars` and fill in your OAuth app credentials:

```bash
cp .dev.vars.example .dev.vars
```

Each variable uses a pipe-delimited (`|`) 3-part format: `<clientId>|<clientSecret>|<redirectUri>`:

| Variable        | Format                                      | Local Callback URL                             |
| --------------- | ------------------------------------------- | ---------------------------------------------- |
| `Google_OAuth`  | `<clientId>\|<clientSecret>\|<redirectUri>` | `http://localhost:5174/oauth-callback/google`  |
| `X_OAuth`       | `<clientId>\|<clientSecret>\|<redirectUri>` | `http://localhost:5174/oauth-callback/x`       |
| `Discord_OAuth` | `<clientId>\|<clientSecret>\|<redirectUri>` | `http://localhost:5174/oauth-callback/discord` |

> Notes:
>
> - For X OAuth, make sure your app is attached to a Project with Pay-per-use API access enabled in the X Developer Console.
> - Telegram login does not require a Worker environment variable.

After updating `.dev.vars`, regenerate the Cloudflare Worker types if needed:

```bash
pnpm cf-typegen
```

Start the development server with:

```bash
pnpm dev
```

Your application will be available at [http://localhost:5174](http://localhost:5174).

## Production

Configure the OAuth secrets declared in `cloudflare.config.ts` (using your production domain for `<redirectUri>`):

```bash
pnpm exec cf workers secrets update Google_OAuth --text "<clientId>|<clientSecret>|<redirectUri>"
pnpm exec cf workers secrets update X_OAuth --text "<clientId>|<clientSecret>|<redirectUri>"
pnpm exec cf workers secrets update Discord_OAuth --text "<clientId>|<clientSecret>|<redirectUri>"
```

Build your project for production:

```bash
pnpm build
```

Preview your build locally:

```bash
pnpm preview
```

Deploy your project to Cloudflare Workers:

```bash
pnpm run deploy
```

## Resources

1. OAuth Providers: https://github.dev/honojs/middleware/blob/main/packages/oauth-providers/src/providers

## Additional Resources

- [Cloudflare Workers Documentation](https://developers.cloudflare.com/workers/)
- [Vite Documentation](https://vitejs.dev/guide/)
- [React Documentation](https://reactjs.org/)
- [Hono Documentation](https://hono.dev/)
