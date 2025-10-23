<?php
declare(strict_types=1);

use App\Core\Request;
use App\Core\Response;
use App\Controllers\AuthController;
use App\Controllers\TaskController;

$router->get('/', function () {
    if (App\Core\Session::get('user_id')) {
        return TaskController::index();
    }
    return Response::redirect('/login');
});

$router->get('/login', [AuthController::class, 'showLogin']);
$router->post('/login', [AuthController::class, 'login']);
$router->get('/register', [AuthController::class, 'showRegister']);
$router->post('/register', [AuthController::class, 'register']);
$router->post('/logout', [AuthController::class, 'logout']);

$router->post('/tasks/create', [TaskController::class, 'create']);
$router->post('/tasks/toggle', [TaskController::class, 'toggle']);
$router->post('/tasks/delete', [TaskController::class, 'delete']);
