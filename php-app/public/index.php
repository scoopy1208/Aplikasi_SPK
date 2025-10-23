<?php
declare(strict_types=1);

// Front controller
// Prefer Composer autoload, fallback to app/autoload.php
if (file_exists(__DIR__ . '/../vendor/autoload.php')) {
    require __DIR__ . '/../vendor/autoload.php';
} else {
    require __DIR__ . '/../app/autoload.php';
}

use App\Core\App;

$app = new App(__DIR__ . '/..');
$app->run();
