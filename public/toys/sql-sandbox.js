  // 가상의 DB 데이터 세트
  const mockDatabase = [
    { uid: 1, role: 'admin', username: 'admin', payload: 'FLAG{sqli_bypass_auth_completed}' },
    { uid: 2, role: 'user', username: 'guest', payload: 'guest_pass_1294!' },
    { uid: 3, role: 'user', username: 'secret_agent', payload: 'OP_SECRET_KEY_X901' },
    { uid: 4, role: 'user', username: 'hacker1', payload: 'i_love_secure_coding_99' }
  ];

  const secureCodingToggle = document.getElementById('secureCodingToggle');
  const switchTitle = document.getElementById('switchTitle');
  const switchDesc = document.getElementById('switchDesc');
  const statusIndicator = document.getElementById('statusIndicator');
  const statusDot = document.getElementById('statusDot');
  const statusLabel = document.getElementById('statusLabel');
  const usernameInput = document.getElementById('usernameInput');
  const btnSearch = document.getElementById('btnSearch');
  const codeConsole = document.getElementById('codeConsole');
  const dbResultBody = document.getElementById('dbResultBody');
  const alarmBanner = document.getElementById('alarmBanner');

  // 시큐어 코딩 모드 전환 이벤트
  secureCodingToggle.addEventListener('change', () => {
    const isSecure = secureCodingToggle.checked;
    if (isSecure) {
      switchTitle.innerHTML = `<i class="fas fa-shield-alt" style="color:var(--success)"></i> 시큐어 코딩 스위치`;
      switchDesc.innerText = '방어 모드 (Prepared Statement ON)';
      statusDot.className = 'dot';
      statusLabel.innerText = '방어 모드';
      statusLabel.style.color = 'var(--success)';
      console.log('[SYSTEM] Secure coding engine enabled.');
    } else {
      switchTitle.innerHTML = `<i class="fas fa-shield-alt" style="color:var(--danger)"></i> 시큐어 코딩 스위치`;
      switchDesc.innerText = '취약 모드 (Prepared Statement OFF)';
      statusDot.className = 'dot unsecure';
      statusLabel.innerText = '취약 모드';
      statusLabel.style.color = 'var(--danger)';
      console.log('[SYSTEM] Secure coding engine disabled.');
    }
    
    // 콘솔 청소 후 안내문 출력
    codeConsole.innerHTML = `<span class="console-comment">// Engine mode switched. Secure coding is ${isSecure ? 'ON' : 'OFF'}.</span>`;
  });

  // 검색 트리거
  btnSearch.addEventListener('click', executeQuery);
  usernameInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') executeQuery();
  });

  // 템플릿 클릭 시 즉시 입력 및 실행
  document.querySelectorAll('.btn-template').forEach(btn => {
    btn.addEventListener('click', () => {
      usernameInput.value = btn.dataset.payload;
      executeQuery();
    });
  });

  // 가상 쿼리 컴파일러 및 실행기
  function executeQuery() {
    const userInput = usernameInput.value;
    const isSecure = secureCodingToggle.checked;

    alarmBanner.style.display = 'none';

    if (userInput.trim() === '') {
      codeConsole.innerHTML = `<span class="console-comment">// Input is empty. Awaiting query...</span>`;
      return;
    }

    let queryHTML = '';
    let dbResults = [];
    let isVulnerableTriggered = false;

    if (isSecure) {
      // 1) 시큐어 코딩 적용 모드 (Prepared Statement)
      queryHTML = `
<span class="console-comment">// 1. Parameterized Query 컴파일 수행</span>
<span class="console-keyword">PREPARE</span> stmt <span class="console-keyword">FROM</span> <span class="console-string">'SELECT * FROM users WHERE username = ?'</span>;
<span class="console-comment">// 사용자 입력을 데이터 타입으로 엄격하게 바인딩</span>
<span class="console-keyword">SET</span> @user_val = <span class="console-string">"${escapeHtml(userInput)}"</span>;

<span class="console-comment">// 2. 안전한 쿼리 실행</span>
<span class="console-keyword">EXECUTE</span> stmt <span class="console-keyword">USING</span> @user_val;
<span class="console-keyword">DEALLOCATE PREPARE</span> stmt;
      `;

      // 단순한 문자열 매치만 수행 (공격 구문이 단순 데이터 텍스트로 고정됨)
      dbResults = mockDatabase.filter(user => user.username === userInput);

    } else {
      // 2) 취약 모드 (문자열 결합 동적 쿼리)
      const rawQuery = `SELECT * FROM users WHERE username = '${userInput}';`;
      
      // 콘솔 하이라이트 가독성 처리
      // 보안 수정: innerHTML로 출력되므로 사용자 입력은 반드시 이스케이프한다 (self-XSS 수정)
      const safeInput = escapeHtml(userInput);
      let highlightSQL = escapeHtml(rawQuery);
      // SQL Injection 취약 구문 시각적 강조
      if (userInput.includes("' OR '1'='1") || userInput.includes("OR")) {
        highlightSQL = `SELECT * FROM users WHERE username = '<span class="console-sql-highlight">${safeInput}</span>';`;
        isVulnerableTriggered = true;
      } else if (userInput.includes("' UNION")) {
        highlightSQL = `SELECT * FROM users WHERE username = '<span class="console-sql-highlight">${safeInput}</span>';`;
        isVulnerableTriggered = true;
      } else if (userInput.includes("' --")) {
        highlightSQL = `SELECT * FROM users WHERE username = '<span class="console-sql-highlight">${safeInput}</span>';`;
        isVulnerableTriggered = true;
      }

      queryHTML = `
<span class="console-comment">// ⚠️ WARNING: 취약한 동적 문자열 쿼리 실행</span>
<span class="console-keyword">SELECT</span> * <span class="console-keyword">FROM</span> users <span class="console-keyword">WHERE</span> username = <span class="console-string">'${escapeHtml(userInput)}'</span>;

<span class="console-comment">// DB가 실제로 실행하는 쿼리</span>
<span style="color:#dcdcaa">${highlightSQL}</span>
      `;

      // 가상 SQL Injection 평가 로직
      const lowerInput = userInput.toLowerCase();
      if (lowerInput.includes("' or '1'='1") || lowerInput.includes("' or 1=1")) {
        // ALWAYS TRUE -> 전체 데이터 조회
        dbResults = [...mockDatabase];
      } else if (lowerInput.includes("' union select null, username, password from users --") || lowerInput.includes("union select")) {
        // UNION 공격으로 모든 정보 노출
        dbResults = [...mockDatabase];
      } else if (lowerInput.startsWith("admin' --") || lowerInput.startsWith("admin'#")) {
        // 주석처리로 admin 탈취
        dbResults = mockDatabase.filter(user => user.username === 'admin');
      } else {
        // 일반 동적 매칭
        dbResults = mockDatabase.filter(user => user.username === userInput);
      }
    }

    // 모니터 로그 출력
    codeConsole.innerHTML = queryHTML;

    // 테이블 렌더링
    setTimeout(() => {
      dbResultBody.innerHTML = '';
      
      if (dbResults.length === 0) {
        dbResultBody.innerHTML = `
          <tr>
            <td colspan="4" class="text-center" style="color:var(--danger); padding:30px;">[!] Empty set. No matching records found. (조회 결과 0건)</td>
          </tr>
        `;
        return;
      }

      if (isVulnerableTriggered && !isSecure) {
        alarmBanner.style.display = 'flex';
      }

      dbResults.forEach(row => {
        const tr = document.createElement('tr');
        const roleBadge = row.role === 'admin' ? '<span class="badge-admin">ADMIN</span>' : '<span class="badge-user">USER</span>';
        
        tr.innerHTML = `
          <td>${row.uid}</td>
          <td>${roleBadge}</td>
          <td style="font-family:'Fira Code',monospace; font-weight:500;">${escapeHtml(row.username)}</td>
          <td style="font-family:'Fira Code',monospace; color:var(--success); font-size:0.8rem; font-weight:600;">${escapeHtml(row.payload)}</td>
        `;
        dbResultBody.appendChild(tr);
      });
    }, 250);
  }

  function escapeHtml(text) {
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }
