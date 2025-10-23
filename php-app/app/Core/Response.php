<?php
declare(strict_types=1);

namespace App\Core;

final class Response
{
    public function __construct(
        private int $status = 200,
        private array $headers = ['Content-Type' => 'text/html; charset=utf-8'],
        private string $body = ''
    ) {}

    public function send(): void
    {
        http_response_code($this->status);
        foreach ($this->headers as $k => $v) {
            header($k . ': ' . $v);
        }
        echo $this->body;
    }

    public static function redirect(string $location): self
    {
        return new self(302, ['Location' => $location], '');
    }
}
