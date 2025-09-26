// CSRFトークンを取得
const token = document.querySelector('meta[name="csrf-token"]').content;

// DOM要素
const addButton = document.getElementById('addButton');
const taskInputField = document.getElementById('taskInput'); // 入力フィールド
const taskList = document.getElementById('taskList');

// ページ読み込み時に全タスクを取得して表示
window.addEventListener('DOMContentLoaded', () => {
    fetch('/tasks')
        .then(response => response.json())
        .then(allTaskRecords => {
            allTaskRecords.forEach(taskRecord => { //全てのデータから一つ取り出して名前をつけてしたの処理を実行。終了後繰り返す
                const li = document.createElement('li');
               
               li.dataset.id = taskRecord.id;

               const formattedData = formatDate(taskRecord.created_at);

               li.innerHTML = `
               <span class="task-id">ID:${taskRecord.id}</span> 
               ${taskRecord.task} 
               <span class="task-date">${formattedData}</span>
               
               <button class="delete-button">
                <svg class="delete-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                 <path d="M3 6h18v2H3V6zm2 3h14v12H5V9zm4 2v8h2v-8H9zm4 0v8h2v-8h-2z"/>
                </svg>
               </button>
               
               `;
               
                taskList.appendChild(li);
            });
        })
        .catch(error => console.error('Error fetching tasks:', error));
});

// 新しいタスクを追加
function addTask(){
    const newTaskInput = taskInputField.value.trim(); // ユーザー入力値
    if (!newTaskInput) return;

    fetch('/tasks', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRF-TOKEN': token
        },
        body: JSON.stringify({ taskContent: newTaskInput }) // storeメソッドに合わせる
    })
    .then(response => response.json())
    .then(data => {
        const li = document.createElement('li');

        li.dataset.id = data.id;

        const formattedData = formatDate(data.created_at);

        li.innerHTML = `
        <span class="task-id">ID:${data.id}</span> 
        ${data.task} 
        <span class="task-date">${formattedData}</span>
        
         <button class="delete-button">
                <svg class="delete-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                 <path d="M3 6h18v2H3V6zm2 3h14v12H5V9zm4 2v8h2v-8H9zm4 0v8h2v-8h-2z"/>
                </svg>
               </button>
        `;

        taskList.appendChild(li);
        taskInputField.value = '';
    })
    .catch(error => console.error('Error adding task:', error));
};

//クリックでaddTaskを起動
addButton.addEventListener("click",addTask);

//エンターでaddTaskを起動
taskInputField.addEventListener("keydown",function(e){
    if (e.key==="Enter"){
        addTask();
    }
})
//タスクを削除
taskList.addEventListener('click', function(e) {
    // クリックされた場所から削除ボタンまでさかのぼる
    const button = e.target.closest('.delete-button');
    if (!button) return; // ボタン以外をクリックした場合は何もしない

    const deleteTargetTask = button.closest('li'); // ボタンの親<li>を取得
    const taskId = deleteTargetTask.dataset.id;    // HTMLに保持していたIDを取得

    // fetchでDELETEリクエストをルートに送信
    fetch(`/tasks/${taskId}`, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRF-TOKEN': token
        }
    })
    .then(response => {
        if (response.ok) deleteTargetTask.remove(); // 成功したら画面からも削除
    })
    .catch(error => console.error('Error deleting task:', error));
});

//日時の表記を修正
function formatDate(isoStoring){
    const data = new Date(isoStoring);
    const year = data.getFullYear();
    const month = String(data.getMonth()+1);
    const day = String(data.getDate());
    const hour = String(data.getHours());
    const min = String(data.getMinutes());

    return`${year}/${month}/${day} ${hour}:${min}`;
}