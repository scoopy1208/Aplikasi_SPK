<?php use App\Core\Csrf; use App\Core\Session; ?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>PHP Native App</title>
  <style>
    body { font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; margin: 2rem; }
    .container { max-width: 720px; margin: 0 auto; }
    .card { border: 1px solid #ddd; border-radius: 8px; padding: 1rem; }
    .row { display: flex; gap: .5rem; align-items: center; }
    .row form { margin: 0; }
    .muted { color: #666; }
    .error { color: #b00020; margin-bottom: 1rem; }
    a { color: #0b5; text-decoration: none; }
    header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }
    input[type=text], input[type=email], input[type=password] { padding: .5rem; border: 1px solid #ccc; border-radius: 4px; width: 100%; }
    button { padding: .5rem .8rem; border: 1px solid #ccc; background: #f8f8f8; border-radius: 4px; cursor: pointer; }
    ul { list-style: none; padding: 0; }
    li { padding: .25rem 0; display: flex; justify-content: space-between; }
  </style>
</head>
<body>
<div class="container">
  <header>
    <div><a href="/">Home</a></div>
    <div>
      <?php if (Session::get('user_email')): ?>
        <span class="muted"><?= htmlspecialchars(Session::get('user_email')) ?></span>
        <form class="row" method="post" action="/logout" style="display:inline;">
          <?= Csrf::field() ?>
          <button type="submit">Logout</button>
        </form>
      <?php else: ?>
        <a href="/login">Login</a>
        <span class="muted">·</span>
        <a href="/register">Register</a>
      <?php endif; ?>
    </div>
  </header>
  <main class="card">
    <?php if (!empty($error)): ?><div class="error"><?= htmlspecialchars($error) ?></div><?php endif; ?>
    <?php echo $content; ?>
  </main>
</div>
</body>
</html>
