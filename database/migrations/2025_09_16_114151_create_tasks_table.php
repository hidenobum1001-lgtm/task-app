<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tasks', function (Blueprint $table) {
            $table->id();             // 自動で増える ID
            $table->string("task");   // タスク内容を保存するカラム
            $table->timestamps();     // 作成日時と更新日時を自動で保存
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tasks');
    }
};
