<?php
declare(strict_types=1);

namespace App\Core;

final class Router
{
    /** @var array<string, array<int, array{pattern:string, handler:callable}>> */
    private array $routes = [];

    public function get(string $pattern, callable $handler): void { $this->add('GET', $pattern, $handler); }
    public function post(string $pattern, callable $handler): void { $this->add('POST', $pattern, $handler); }

    private function add(string $method, string $pattern, callable $handler): void
    {
        $this->routes[$method][] = ['pattern' => $pattern, 'handler' => $handler];
    }

    public function dispatch(Request $request): Response
    {
        $methodRoutes = $this->routes[$request->method] ?? [];
        foreach ($methodRoutes as $r) {
            if ($r['pattern'] === $request->path) {
                // Support handlers that either accept (Request) or no arguments
                try {
                    $result = ($r['handler'])($request);
                } catch (\ArgumentCountError) {
                    $result = ($r['handler'])();
                }
                return $result instanceof Response ? $result : new Response(200, body: (string)$result);
            }
        }
        return new Response(404, body: 'Not Found');
    }
}
