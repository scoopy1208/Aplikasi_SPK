<?php
declare(strict_types=1);

namespace App\Controllers;

use App\Core\Request;
use App\Core\Response;
use App\Core\Session;
use App\Core\Csrf;
use App\Core\DB;

final class AuthController
{
    public static function showLogin(): Response
    {
        ob_start();
        $error = Session::flash('error');
        include __DIR__ . '/../Views/auth/login.php';
        return new Response(body: (string)ob_get_clean());
    }

    public static function showRegister(): Response
    {
        ob_start();
        $error = Session::flash('error');
        include __DIR__ . '/../Views/auth/register.php';
        return new Response(body: (string)ob_get_clean());
    }

    public static function register(Request $request): Response
    {
        if (!Csrf::verify($request)) {
            Session::flash('error', 'Invalid CSRF token');
            return Response::redirect('/register');
        }
        $email = trim((string)$request->input('email', ''));
        $password = (string)$request->input('password', '');
        if ($email === '' || $password === '') {
            Session::flash('error', 'Email and password are required');
            return Response::redirect('/register');
        }
        $hash = password_hash($password, PASSWORD_DEFAULT);
        $pdo = DB::pdo();
        try {
            $stmt = $pdo->prepare('INSERT INTO users (email, password_hash, created_at) VALUES (:email, :hash, :ts)');
            $stmt->execute([':email' => $email, ':hash' => $hash, ':ts' => date('c')]);
        } catch (\PDOException $e) {
            Session::flash('error', 'Email already registered');
            return Response::redirect('/register');
        }
        Session::put('user_email', $email);
        Session::put('user_id', (int)$pdo->lastInsertId());
        return Response::redirect('/');
    }

    public static function login(Request $request): Response
    {
        if (!Csrf::verify($request)) {
            Session::flash('error', 'Invalid CSRF token');
            return Response::redirect('/login');
        }
        $email = trim((string)$request->input('email', ''));
        $password = (string)$request->input('password', '');
        $stmt = DB::pdo()->prepare('SELECT id, password_hash FROM users WHERE email = :email');
        $stmt->execute([':email' => $email]);
        $user = $stmt->fetch();
        if (!$user || !password_verify($password, $user['password_hash'])) {
            Session::flash('error', 'Invalid credentials');
            return Response::redirect('/login');
        }
        Session::put('user_email', $email);
        Session::put('user_id', (int)$user['id']);
        return Response::redirect('/');
    }

    public static function logout(): Response
    {
        Session::destroy();
        return Response::redirect('/login');
    }
}
