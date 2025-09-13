# Console観測ログ用スニペット

## 常駐ウィンドウ表示
```js
console.log('[init] TaskKiller resident window loaded');
console.log('[state] window position =', { x: window.screenX, y: window.screenY });
```

## ドラッグ移動
```js
let isDragging = false;
let startX, startY, startLeft, startTop;

residentWindow.addEventListener('mousedown', (e) => {
  isDragging = true;
  startX = e.clientX;
  startY = e.clientY;
  startLeft = parseInt(residentWindow.style.left) || 0;
  startTop = parseInt(residentWindow.style.top) || 0;
  console.log('[drag] start', { x: startX, y: startY });
});

document.addEventListener('mousemove', (e) => {
  if (!isDragging) return;
  const deltaX = e.clientX - startX;
  const deltaY = e.clientY - startY;
  residentWindow.style.left = (startLeft + deltaX) + 'px';
  residentWindow.style.top = (startTop + deltaY) + 'px';
  console.log('[drag] move', { deltaX, deltaY });
});

document.addEventListener('mouseup', () => {
  if (isDragging) {
    isDragging = false;
    console.log('[drag] end', { 
      position: { 
        left: residentWindow.style.left, 
        top: residentWindow.style.top 
      } 
    });
  }
});
```

## クイックボタン
```js
completeBtn.addEventListener('click', () => {
  console.log('[click] complete', { taskId: currentTask.id });
});

postponeBtn.addEventListener('click', () => {
  console.log('[click] postpone', { taskId: currentTask.id });
});

consultBtn.addEventListener('click', () => {
  console.log('[click] consult', { taskId: currentTask.id });
});
```

## localStorage操作
```js
// 保存
function saveTask(task) {
  const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
  tasks.push(task);
  localStorage.setItem('tasks', JSON.stringify(tasks));
  console.log('[storage] save', { taskId: task.id, totalTasks: tasks.length });
}

// 読み込み
function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
  console.log('[storage] load', { count: tasks.length, tasks: tasks.slice(0, 3) });
  return tasks;
}
```

## 状態表示
```js
function updateStatusIndicator(energy, focus) {
  console.log('[state] status', { energy, focus });
  // 状態インジケータの更新
}
```

## 例外の捕捉
```js
try { 
  // 処理 
} catch (err) {
  console.error('[error] exception', err);
}
```

