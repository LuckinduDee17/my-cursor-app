(function() {
  const display = document.getElementById('display');
  let expression = '';

  function updateDisplay() {
    display.textContent = expression.length ? expression : '0';
  }

  function appendValue(value) {
    expression += value;
    updateDisplay();
  }

  function clearAll() {
    expression = '';
    updateDisplay();
  }

  function backspace() {
    expression = expression.slice(0, -1);
    updateDisplay();
  }

  function sanitize(input) {
    return input.replace(/[^\d+\-*/().×÷]/g, '');
  }

  function toJs(input) {
    return input.replace(/×/g, '*').replace(/÷/g, '/');
  }

  function evaluateExpression() {
    if (!expression) return;
    const safe = sanitize(expression);
    try {
      const result = Function('return (' + toJs(safe) + ')')();
      if (typeof result === 'number' && isFinite(result)) {
        expression = String(result);
      } else {
        expression = 'Error';
      }
    } catch {
      expression = 'Error';
    }
    updateDisplay();
  }

  document.querySelectorAll('button').forEach((btn) => {
    const value = btn.getAttribute('data-value');
    const action = btn.getAttribute('data-action');
    btn.addEventListener('click', () => {
      if (action === 'clear') return clearAll();
      if (action === 'back') return backspace();
      if (action === 'equals') return evaluateExpression();
      if (value != null) return appendValue(value);
    });
  });

  window.addEventListener('keydown', (e) => {
    const key = e.key;
    if (key === 'Enter') { e.preventDefault(); evaluateExpression(); return; }
    if (key === 'Backspace') { e.preventDefault(); backspace(); return; }
    if (key === 'Escape') { e.preventDefault(); clearAll(); return; }
    if (/^[0-9+\-*/().]$/.test(key)) { appendValue(key); return; }
  });

  updateDisplay();
})();


