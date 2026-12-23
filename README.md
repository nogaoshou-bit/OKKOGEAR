# OKKOGEAR

The OKKOGEAR storefront: outdoor essentials with a field-ready, no-frills design.

## Run locally

```sh
npm install
npm run init
npx @tailwindcss/cli -i ./views/css/styles.css -o ./public/css/styles.css -m
npm run dev
```

Open http://localhost:3000. `npm run init` creates local configuration and placeholder payment credentials; keep real credentials in the ignored files under `config/`.

## Products and shop configuration

- Product details and images live in `products/<product-handle>/`.
- Shop branding and storefront copy live in `config/config.yml`.
- Set up Stripe or PayPal credentials in local `config/test.yml` and `config/production.yml` before accepting payments.

Build the static storefront with `npm run build`.

## GitHub Pages

Every push to `main` builds the storefront and publishes the generated static files to the configured Pages source (the `main` branch root). The site is served at https://nogaoshou-bit.github.io/OKKOGEAR/.
