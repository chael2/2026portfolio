  let accessKey = "";
  let todoItems = [];

  const shieldGateCard = document.getElementById('shieldGateCard');
  const dashboardContainer = document.getElementById('dashboardContainer');
  const accessKeyInput = document.getElementById('accessKeyInput');
  const btnUnlock = document.getElementById('btnUnlock');
  const btnLogout = document.getElementById('btnLogout');

  const todoTextInput = document.getElementById('todoTextInput');
  const todoCategorySelect = document.getElementById('todoCategorySelect');
  const todoUrgencySelect = document.getElementById('todoUrgencySelect');
  const todoDateInput = document.getElementById('todoDateInput');
  const btnAddTask = document.getElementById('btnAddTask');
  
  const todoListWrapper = document.getElementById('todoListWrapper');
  const encryptViewer = document.getElementById('encryptViewer');
  const consoleInput = document.getElementById('consoleInput');

  // 통계 요소
  const statTotal = document.getElementById('statTotal');
  const statPending = document.getElementById('statPending');
  const statCompleted = document.getElementById('statCompleted');

  // 기본 마감기한 설정 (오늘 날짜)
  const today = new Date().toISOString().split('T')[0];
  todoDateInput.value = today;

  // 1. 잠금 해제 검증 이벤트
  btnUnlock.addEventListener('click', attemptUnlock);
  accessKeyInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') attemptUnlock();
  });

  function attemptUnlock() {
    const key = accessKeyInput.value.trim();
    if (!key) return;

    accessKey = key;
    shieldGateCard.style.display = 'none';
    dashboardContainer.style.display = 'block';
    
    // 데이터 불러오기 및 복호화
    loadAndDecryptData();
    renderTasks();
    accessKeyInput.value = '';
  }

  // 2. 잠금 잠그기 이벤트
  btnLogout.addEventListener('click', () => {
    accessKey = "";
    todoItems = [];
    dashboardContainer.style.display = 'none';
    shieldGateCard.style.display = 'block';
    accessKeyInput.focus();
  });

  // 3. 할 일 일정 등록 이벤트
  btnAddTask.addEventListener('click', addNewTask);
  
  function addNewTask() {
    const text = todoTextInput.value.trim();
    if (!text) return;

    const cat = todoCategorySelect.value;
    const urgency = todoUrgencySelect.value;
    const date = todoDateInput.value;

    const newItem = {
      id: Date.now(),
      text: text,
      category: cat,
      urgency: urgency,
      date: date || today,
      completed: false
    };

    todoItems.unshift(newItem);
    todoTextInput.value = '';
    
    saveAndEncryptData();
    renderTasks();
  }

  // 4. 데이터 암호화 저장소 제어 (간단한 XOR + Base64 기법)
  function saveAndEncryptData() {
    if (!accessKey) return;
    
    const plainString = JSON.stringify(todoItems);
    const encryptedString = xorEncryptDecrypt(plainString, accessKey);
    
    localStorage.setItem('secure_todo_payload', encryptedString);
    encryptViewer.innerText = encryptedString;
  }

  // 5. 데이터 로드 및 복호화
  function loadAndDecryptData() {
    const encryptedData = localStorage.getItem('secure_todo_payload');
    if (!encryptedData) {
      // 데이터 없는 경우 예시 데이터 바인딩
      todoItems = [
        { id: 101, text: '포트폴리오 모바일 반응형 전수 검사하기', category: 'DEV', urgency: 'HIGH', date: today, completed: false },
        { id: 102, text: '기말 팀 과제 Web-Pedia v2 병합 및 퀴즈 구동 테스트', category: 'SEC', urgency: 'MID', date: today, completed: true },
        { id: 103, text: '로컬스토리지 방명록 XSS 취약성 방어 검수', category: 'SEC', urgency: 'HIGH', date: today, completed: false }
      ];
      saveAndEncryptData();
      return;
    }

    try {
      const decryptedString = xorEncryptDecrypt(encryptedData, accessKey);
      todoItems = JSON.parse(decryptedString);
      encryptViewer.innerText = encryptedData;
    } catch(e) {
      console.error('[SECURITY ERROR] Decryption failed. Incorrect key or damaged database.', e);
      encryptViewer.innerText = "[!] Access Key가 맞지 않거나 저장된 값이 손상되었습니다.";
      todoItems = [];
    }
  }

  // XOR 암호화/복호화 알고리즘
  function xorEncryptDecrypt(input, key) {
    let output = "";
    for (let i = 0; i < input.length; i++) {
      const c = input.charCodeAt(i);
      const k = key.charCodeAt(i % key.length);
      output += String.fromCharCode(c ^ k);
    }
    // 특수문자 및 공백 보호를 위해 가볍게 Base64 인코딩/디코딩 변조
    try {
      return btoa(unescape(encodeURIComponent(output)));
    } catch(e) {
      // 오류 상황 시 역변환
      return btoa(output);
    }
  }

  // 6. UI 일정 렌더링
  function renderTasks() {
    todoListWrapper.innerHTML = '';
    
    let total = todoItems.length;
    let completed = 0;

    if (total === 0) {
      todoListWrapper.innerHTML = `
        <div style="text-align:center; color:var(--muted); padding:30px; font-size:0.83rem;">[+] 할 일이 없습니다. 새 할 일을 추가하세요.</div>
      `;
    }

    todoItems.forEach((task, idx) => {
      if (task.completed) completed++;

      const item = document.createElement('div');
      item.className = `todo-item ${task.completed ? 'completed' : ''}`;
      
      const badgeClass = `badge-${task.category.toLowerCase()}`;
      const urgencyClass = `urgency-${task.urgency.toLowerCase()}`;

      item.innerHTML = `
        <div class="todo-main">
          <label class="checkbox-container">
            <input type="checkbox" ${task.completed ? 'checked' : ''} data-id="${task.id}" class="check-toggle" />
            <span class="checkmark"></span>
          </label>
          <div class="todo-content">
            <div class="todo-text">${escapeHtml(task.text)}</div>
            <div class="todo-meta">
              <span class="todo-badge ${badgeClass}">${task.category}</span>
              <span class="urgency-indicator ${urgencyClass}">${task.urgency}</span>
              <span><i class="far fa-calendar"></i> ${task.date}</span>
            </div>
          </div>
        </div>
        <button class="btn-delete" data-id="${task.id}"><i class="fas fa-trash-alt"></i></button>
      `;
      todoListWrapper.appendChild(item);
    });

    // 통계 동기화
    statTotal.innerText = total;
    statCompleted.innerText = completed;
    statPending.innerText = total - completed;

    // 이벤트 리바인딩
    document.querySelectorAll('.check-toggle').forEach(chk => {
      chk.addEventListener('change', (e) => {
        const id = parseInt(e.target.dataset.id);
        toggleTaskCompletion(id);
      });
    });

    document.querySelectorAll('.btn-delete').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const button = e.target.closest('.btn-delete');
        const id = parseInt(button.dataset.id);
        deleteTask(id);
      });
    });
  }

  // 상태 토글
  function toggleTaskCompletion(id) {
    const task = todoItems.find(t => t.id === id);
    if (task) {
      task.completed = !task.completed;
      saveAndEncryptData();
      renderTasks();
    }
  }

  // 삭제
  function deleteTask(id) {
    todoItems = todoItems.filter(t => t.id !== id);
    saveAndEncryptData();
    renderTasks();
  }

  // HTML 이스케이프
  function escapeHtml(text) {
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // 7. 미니 CLI 콘솔 입력 명령어 처리
  consoleInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const command = consoleInput.value.trim();
      consoleInput.value = '';
      if (!command) return;

      processConsoleCommand(command);
    }
  });

  function processConsoleCommand(command) {
    const parts = command.split(' ');
    const action = parts[0].toLowerCase();
    const arg = parts.slice(1).join(' ');

    if (action === 'add') {
      if (!arg) {
        alert("Usage: add <task text>");
        return;
      }
      const newItem = {
        id: Date.now(),
        text: arg,
        category: 'DEV',
        urgency: 'MID',
        date: today,
        completed: false
      };
      todoItems.unshift(newItem);
      saveAndEncryptData();
      renderTasks();
    } else if (action === 'del') {
      const index = parseInt(arg);
      if (isNaN(index) || index < 1 || index > todoItems.length) {
        alert("Usage: del <number (1 ~ " + todoItems.length + ")>");
        return;
      }
      todoItems.splice(index - 1, 1);
      saveAndEncryptData();
      renderTasks();
    } else if (action === 'clear') {
      todoItems = [];
      saveAndEncryptData();
      renderTasks();
    } else {
      alert("Unknown command. Use: [add <text>], [del <num>], [clear]");
    }
  }
