<?php ob_start(); use App\Core\Csrf; ?>
<h2>Your Tasks</h2>
<form class="row" method="post" action="/tasks/create">
  <?= Csrf::field() ?>
  <input type="text" name="title" placeholder="New task" required>
  <button type="submit">Add</button>
</form>
<ul>
  <?php foreach ($tasks as $t): ?>
    <li>
      <form class="row" method="post" action="/tasks/toggle">
        <?= Csrf::field() ?>
        <input type="hidden" name="id" value="<?= (int)$t['id'] ?>">
        <button type="submit"><?= $t['is_done'] ? '☑' : '☐' ?></button>
      </form>
      <span style="flex:1;<?= $t['is_done'] ? 'text-decoration: line-through;' : '' ?>">
        <?= htmlspecialchars($t['title']) ?>
      </span>
      <form class="row" method="post" action="/tasks/delete">
        <?= Csrf::field() ?>
        <input type="hidden" name="id" value="<?= (int)$t['id'] ?>">
        <button type="submit">Delete</button>
      </form>
    </li>
  <?php endforeach; ?>
</ul>
<?php $content = ob_get_clean(); include __DIR__ . '/../layout.php'; ?>
