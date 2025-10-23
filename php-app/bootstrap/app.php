<?php
declare(strict_types=1);

use App\Core\Router;
use App\Core\Request;
use App\Core\Session;
use App\Core\Csrf;
use App\Core\DB;
use App\Core\Migrator;

return function (string $basePath) {
    $config = require $basePath . '/config/app.php';

    Session::start();
    Csrf::init();

    DB::init($basePath . '/storage/database.sqlite');
    Migrator::runMigrations($basePath . '/storage');

    $router = new Router();
    require $basePath . '/routes/web.php';

    return [$router, $config];
};
