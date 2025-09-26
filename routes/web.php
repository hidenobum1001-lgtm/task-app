<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\TaskController;

// トップページ用の GET ルート
Route::get('/', function () {
    return view('welcome'); // resources/views/welcome.blade.php を表示
});

// 全タスク取得用の GET ルート
Route::get('/tasks', [TaskController::class, 'index']);

// タスク登録用の POST ルート
Route::post('/tasks', [TaskController::class, 'store']);

//削除処理の指示
Route::delete('/tasks/{deleteTaskId}', [TaskController::class, 'destroy']);