<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Task;

class TaskController extends Controller
{
    // タスク保存
    public function store(Request $req)
    {
        // バリデーション（空のタスクを防ぐ）
        $req->validate([
            'taskContent' => 'required|string|max:255',
        ]);

        // JS から送られた入力値を変数に格納
        $taskInputFromJs = $req->taskContent;

         // 登録部分
         $newTask = new Task();            // 新しいTaskモデルの箱を作る
         $newTask->task = $taskInputFromJs; // taskカラムに値をセット
         $newTask->save();                  // DBに保存（INSERT）
          
         // 受け取り部分
         $savedTaskRecord = Task::find($newTask->id); // DBから保存したレコードを取得
        
         // JSONで返す（フロント側で表示するため）
         return response()->json([
            "id" => $savedTaskRecord->id,
            'task' => $savedTaskRecord->task,
            "created_at" => $savedTaskRecord->created_at
        ]);
    }

    // 全タスク取得
    public function index()
    {
        // DB から全タスクを取得
        $allTaskRecords = Task::orderBy('id', 'asc')->get();

        // JSON で返す
        return response()->json($allTaskRecords);
    }

    //タスクの削除
    public function destroy($deleteTaskId){
        $task = Task::find($deleteTaskId);
        if($task){
            $task->delete();
            return response()->json();
        }
    }
}
