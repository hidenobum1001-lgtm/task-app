<!DOCTYPE html>
<html lang="ja">
<head>

    <meta charset="UTF-8">
    <title>タスク管理アプリ</title>
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <!-- Vite を使って JS を読み込む -->
    @vite(['resources/js/app.js', 'resources/css/app.css'])

</head>
<body>
<div>
    <h1>To-do LIST APP</h1>
</div>
<div class="input-wrapper">
    <input type="text" id="taskInput" placeholder="タスクを入力">
    <button id="addButton">＋</button>
</div>

<!--入力したタスク一覧を表示するリスト-->
<div>
    <ul id="taskList"></ul>
</div>

</body>
</html>
