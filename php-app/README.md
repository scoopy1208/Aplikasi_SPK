# PHP Native App (SQLite, Auth, Tasks)

## Requirements
- PHP 8.1+
- SQLite3 extension enabled

## Install

```bash
cd php-app
composer dump-autoload || true
```

If Composer is not available, the app uses very little and will still work, but PSR-4 autoloading requires Composer. You can run without it by using a simple autoloader.

## Run (built-in PHP server)

```bash
php -S localhost:8000 -t public public/index.php
```

Open `http://localhost:8000`.

## Features
- Simple router
- CSRF protection
- Session-based auth (register/login/logout)
- Tasks CRUD (create, toggle, delete)
- SQLite auto-migrations on first run
