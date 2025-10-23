<?php ob_start(); ?>
<h2>Register</h2>
<form method="post" action="/register">
  <?= App\Core\Csrf::field() ?>
  <div>
    <label>Email</label>
    <input type="email" name="email" required>
  </div>
  <div>
    <label>Password</label>
    <input type="password" name="password" required>
  </div>
  <button type="submit">Create account</button>
</form>
<p class="muted">Already have an account? <a href="/login">Login</a></p>
<?php $content = ob_get_clean(); include __DIR__ . '/../layout.php'; ?>
