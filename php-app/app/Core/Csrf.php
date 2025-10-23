<?php
declare(strict_types=1);

namespace App\Core;

final class Csrf
{
    private const TOKEN_KEY = '_csrf_token';

    public static function init(): void
    {
        if (!Session::get(self::TOKEN_KEY)) {
            Session::put(self::TOKEN_KEY, bin2hex(random_bytes(16)));
        }
    }

    public static function token(): string
    {
        return (string) Session::get(self::TOKEN_KEY);
    }

    public static function field(): string
    {
        $t = htmlspecialchars(self::token(), ENT_QUOTES, 'UTF-8');
        return '<input type="hidden" name="_csrf" value="' . $t . '">';
    }

    public static function verify(Request $request): bool
    {
        $sent = (string)($request->input('_csrf') ?? '');
        return hash_equals(self::token(), $sent);
    }
}
