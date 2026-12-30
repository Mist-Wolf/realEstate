# DEGMAK Estates

DEGMAK Estates is a full-stack real estate platform built with Laravel, React, Inertia.js, and Tailwind CSS. It combines traditional property listings with boarding-house discovery, room management, bookings, reviews, favorites, and messaging.

## Features

- Property and boarding-house search
- Interactive map search for properties
- Property details and image galleries
- Boarding-house listings, rooms, amenities, and reviews
- Favorites and side-by-side comparison
- Booking requests and agent booking management
- Student, agent, and administrator dashboards
- Direct conversations and message threads
- Profile and account settings
- Contact submissions
- University and landlord verification workflows
- Role-based access control

## Technology Stack

| Area | Technology |
| --- | --- |
| Backend | Laravel 12, PHP 8.2+ |
| Frontend | React 19, TypeScript 5 |
| Bridge | Inertia.js 2 |
| Styling | Tailwind CSS 4 |
| Build tool | Vite 7 |
| Database | SQLite by default; MySQL or another Laravel-supported database may be configured |
| Authentication | Laravel Fortify and application middleware |
| UI | Radix UI, Headless UI, Lucide, and Iconify |

## Requirements

- PHP 8.2 or newer
- Composer
- Node.js 18 or newer
- npm
- SQLite, or MySQL/MariaDB for an alternative database setup

## Installation

Run the following commands from the project root.

### 1. Install dependencies

```powershell
composer install
npm install
```

### 2. Configure the environment

```powershell
Copy-Item .env.example .env
php artisan key:generate
```

The example configuration uses SQLite. Create the database file if it does not already exist:

```powershell
New-Item -ItemType File -Path database\database.sqlite -Force
```

For MySQL or another database, update `DB_CONNECTION` and the matching `DB_*` values in `.env`.

### 3. Run migrations

```powershell
php artisan migrate
```

### 4. Link public storage

```powershell
php artisan storage:link
```

### 5. Start the application

The project includes a combined development command:

```powershell
composer run dev
```

This starts Laravel, the queue listener, and Vite. You can also run the services separately:

```powershell
# Terminal 1
php artisan serve

# Terminal 2
npm run dev
```

Open **http://localhost:8000**.

## Main Routes

| Area | Routes |
| --- | --- |
| Public | `/`, `/about`, `/contact`, `/properties`, `/properties/map`, `/boarding-houses` |
| Authentication | `/login`, `/register`, `/dashboard` |
| User | `/submit-property`, `/my-properties`, `/profile`, `/favorites`, `/comparison`, `/bookings`, `/conversations` |
| Agent | `/agent/dashboard`, `/agent/properties`, `/agent/boarding-houses`, `/agent/bookings`, `/agent/messages` |
| Admin | `/admin/dashboard`, `/admin/users`, `/admin/agents`, `/admin/properties`, `/admin/boarding-houses`, `/admin/universities`, `/admin/analytics` |

Route names and protected routes are defined in `routes/web.php`.

## Project Structure

```text
app/
  Http/
    Controllers/       # Public, user, agent, and admin controllers
    Middleware/        # Authentication and role middleware
  Models/              # Eloquent models and relationships
database/
  migrations/          # Application database schema
  seeders/             # Database seeders
resources/
  js/
    pages/             # Inertia React pages
    components/        # Shared UI components
    layouts/           # Application layouts
routes/
  web.php              # Browser routes
  settings.php         # Account and security settings routes
tests/
  Feature/             # HTTP and application feature tests
  Unit/                # Unit tests
```

## Development Commands

```powershell
npm run dev          # Start Vite
npm run build        # Build frontend assets
npm run build:ssr    # Build frontend and SSR assets
npm run types        # Run TypeScript type checking
npm run lint         # Run ESLint
npm run format       # Format resources with Prettier
composer run test    # Clear configuration and run the PHPUnit test suite
php artisan route:list
```

## Testing

Run the test suite with:

```powershell
php artisan test
```

Or use the Composer script:

```powershell
composer run test
```

Tests cover authentication, account settings, dashboard access, and property creation where implemented.

## Database

The default development database is SQLite at `database/database.sqlite`. Database migrations are stored in `database/migrations/`.

To rerun migrations on an existing local database:

```powershell
php artisan migrate
```

For a fresh local database:

```powershell
php artisan migrate:fresh
```

> Warning: `migrate:fresh` permanently removes existing database data.

## Storage

User-uploaded and application media are handled through Laravel's public disk. Ensure the storage link exists:

```powershell
php artisan storage:link
```

Uploaded files are normally stored under `storage/app/public/` and become available through `public/storage/`.

## Troubleshooting

### Vite assets are missing

Start Vite or build production assets:

```powershell
npm run dev
# or
npm run build
```

### Database connection fails

- Confirm the database file exists for SQLite.
- Check `DB_*` values in `.env`.
- Confirm MySQL/MariaDB is running if using it instead of SQLite.
- Run `php artisan migrate`.

### Routes or configuration appear stale

```powershell
php artisan optimize:clear
composer dump-autoload
```

### Storage link issues

```powershell
Remove-Item public\storage -Recurse -Force -ErrorAction SilentlyContinue
php artisan storage:link
```

## Production Notes

Before deploying:

- Set `APP_ENV=production`
- Set `APP_DEBUG=false`
- Set a secure `APP_KEY`
- Configure `APP_URL`
- Configure a persistent database
- Configure mail and queue services as needed
- Run `npm run build`
- Run `php artisan migrate --force`
- Run `php artisan config:cache`
- Run `php artisan route:cache`
- Run `php artisan view:cache`
- Configure HTTPS and storage/backup policies

## Documentation

Additional implementation and setup notes are available in the repository root:

- [APPLICATION_MAP.md](APPLICATION_MAP.md)
- [BOARDING_MODULE_IMPLEMENTATION.md](BOARDING_MODULE_IMPLEMENTATION.md)
- [BOARDING_MODULE_SUMMARY.md](BOARDING_MODULE_SUMMARY.md)
- [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md)
- [PROJECT_STATUS.md](PROJECT_STATUS.md)
- [QUICK_START.md](QUICK_START.md)
- [SETUP_GUIDE.md](SETUP_GUIDE.md)

## License

See the applicable project owner or repository policy for licensing terms.
