# Dev App GraphQL Server

GraphQL server backed by SQLite that manages the navigation menu of the dev app.

## Structure

- `index.ts` - GraphQL server (GraphQL Yoga)
- `db/` - SQLite database
  - `database.ts` - Connection and queries
  - `init.sql` - SQL schema
  - `seed.ts` - Seed data
- `schema/` - GraphQL schema
  - `schema.ts` - Schema, types and resolvers

## Install

```bash
cd server
npm install
```

## Initialize the database

```bash
npm run db:init
```

This creates `db/database.sqlite` and fills it with seed data.

## Run

### Server only
```bash
npm run dev
```

The server is available at `http://localhost:3001/graphql`.

### Together with the frontend
From `apps/dev-app/`:
```bash
npm run dev:all
```

This starts both the frontend (Vite) and the GraphQL server.

## GraphQL Playground

Once the server is running, open `http://localhost:3001/graphql` to use the GraphQL Playground.

### Example query

```graphql
query {
  navigation {
    key
    title
    items {
      key
      label
      icon
      badge
      routePath
    }
  }
}
```

### Example mutation

```graphql
mutation {
  updateNavigationItem(
    id: 1
    label: "New Label"
    icon: "new-icon"
  ) {
    id
    label
    icon
  }
}
```

## API Endpoints

- `POST /graphql` - GraphQL endpoint
- `GET /graphql` - GraphQL Playground (dev mode only)

## Database

The SQLite database is stored in `db/database.sqlite`.

**Note:** The database file is listed in `.gitignore` and is never committed.

## Database schema

### navigation_sections
- `id` - Primary key
- `key` - Unique section key
- `title` - Section title
- `order_index` - Display order

### navigation_items
- `id` - Primary key
- `section_key` - Parent section
- `key` - Unique item key
- `label` - Item text
- `icon` - Icon name
- `badge` - Badge (optional)
- `route_path` - Navigation path
- `order_index` - Order within the section
- `is_active` - Whether the item is active
- `is_disabled` - Whether the item is disabled
