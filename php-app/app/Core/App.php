<?php
declare(strict_types=1);

namespace App\Core;

final class App
{
    private string $basePath;

    public function __construct(string $basePath)
    {
        $this->basePath = rtrim($basePath, '/');
    }

    public function run(): void
    {
        [$router, $config] = (require $this->basePath . '/bootstrap/app.php')($this->basePath);
        $request = Request::fromGlobals();
        $response = $router->dispatch($request);
        $response->send();
    }
}
