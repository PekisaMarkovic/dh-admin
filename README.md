# Stockly (dh-admin)

The app of the super admins of Stockly: they see every company. Built like dh-dashboard, on the same API.

```sh
cp .env.example .env
pnpm install
pnpm dev   # http://localhost:4400
```

Only a user with the `super.admin` role can sign in. In production the API needs `APP_ADMIN` set to the domain of this app (CORS).
