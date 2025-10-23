<?php
declare(strict_types=1);

namespace App\Controllers;

use App\Core\Request;
use App\Core\Response;
use App\Core\Session;
use App\Core\Csrf;
use App\Core\DB;

final class TaskController
{
    private static function requireAuth(): ?Response
    {
        if (!Session::get('user_id')) {
            return Response::redirect('/login');
        }
        return null;
    }

    public static function index(): Response
    {
        if ($r = self::requireAuth()) return $r;
        $userId = (int) Session::get('user_id');
        $stmt = DB::pdo()->prepare('SELECT id, title, is_done FROM tasks WHERE user_id = :uid ORDER BY id DESC');
        $stmt->execute([':uid' => $userId]);
        $tasks = $stmt->fetchAll();
        ob_start();
        include __DIR__ . '/../Views/tasks/index.php';
        return new Response(body: (string)ob_get_clean());
    }

    public static function create(Request $request): Response
    {
        if ($r = self::requireAuth()) return $r;
        if (!Csrf::verify($request)) {
            Session::flash('error', 'Invalid CSRF token');
            return Response::redirect('/');
        }
        $title = trim((string)$request->input('title', ''));
        if ($title === '') {
            Session::flash('error', 'Title is required');
            return Response::redirect('/');
        }
        $stmt = DB::pdo()->prepare('INSERT INTO tasks (user_id, title, is_done, created_at) VALUES (:uid, :title, 0, :ts)');
        $stmt->execute([':uid' => (int)Session::get('user_id'), ':title' => $title, ':ts' => date('c')]);
        return Response::redirect('/');
    }

    public static function toggle(Request $request): Response
    {
        if ($r = self::requireAuth()) return $r;
        if (!Csrf::verify($request)) {
            Session::flash('error', 'Invalid CSRF token');
            return Response::redirect('/');
        }
        $id = (int) $request->input('id');
        $stmt = DB::pdo()->prepare('UPDATE tasks SET is_done = CASE WHEN is_done=1 THEN 0 ELSE 1 END WHERE id = :id AND user_id = :uid');
        $stmt->execute([':id' => $id, ':uid' => (int)Session::get('user_id')]);
        return Response::redirect('/');
    }

    public static function delete(Request $request): Response
    {
        if ($r = self::requireAuth()) return $r;
        if (!Csrf::verify($request)) {
            Session::flash('error', 'Invalid CSRF token');
            return Response::redirect('/');
        }
        $id = (int) $request->input('id');
        $stmt = DB::pdo()->prepare('DELETE FROM tasks WHERE id = :id AND user_id = :uid');
        $stmt->execute([':id' => $id, ':uid' => (int)Session::get('user_id')]);
        return Response::redirect('/');
    }
}
