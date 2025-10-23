<?php
declare(strict_types=1);

namespace App\Core;

final class Request
{
    public string $method;
    public string $path;
    public array $query;
    public array $body;
    public array $files;
    public array $cookies;
    public array $server;

    private function __construct() {}

    public static function fromGlobals(): self
    {
        $req = new self();
        $req->method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
        $req->path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
        $req->query = $_GET;
        $req->body = $_POST;
        $req->files = $_FILES;
        $req->cookies = $_COOKIE;
        $req->server = $_SERVER;
        return $req;
    }

    public function input(string $key, mixed $default = null): mixed
    {
        return $this->body[$key] ?? $this->query[$key] ?? $default;
    }
}
