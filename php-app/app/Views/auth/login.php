<?php ob_start(); ?>
<h2>Login</h2>
<form method="post" action="/login">
  <?= App\Core\Csrf::field() ?>
  <div>
    <label>Email</label>
    <input type="email" name="email" required>
  </div>
  <div>
    <label>Password</label>
    <input type="password" name="password" required>
  </div>
  <button type="submit">Login</button>
</form>
<p class="muted">No account? <a href="/register">Register</a></p>
<?php $content = ob_get_clean(); include __DIR__ . '/../layout.php'; ?>
