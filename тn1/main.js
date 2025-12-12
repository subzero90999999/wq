const input = document.getElementById('email');
    const hint = document.getElementById('hint');
    const sendBtn = document.getElementById('sendBtn');
    const fieldWrap = document.getElementById('fieldWrap');

    function setState(state, message = ''){
       const container = document.querySelector('.card');
      container.classList.remove('is-valid','is-invalid');
      if(state === 'valid'){
        container.classList.add('is-valid');
        hint.textContent = message || 'Ok';
      } else if(state === 'invalid'){
        container.classList.add('is-invalid');
        hint.textContent = message || 'Некорректный e-mail';
      } else {
        hint.textContent = message || '\u00A0';
      }
    }

    function validateEmail(value){
      if(value !== value.trim()) return {valid:false, message:'Нет пробелов в начале/конце'};
      if(/\s/.test(value)) return {valid:false, message:'Нет пробелов внутри строки'};

      const parts = value.split('@');
      if(parts.length !== 2) return {valid:false, message:'Должен быть ровно один символ @'};

      const [local, domain] = parts;

       if(local.length === 0) return {valid:false, message:'Левая часть (до @) не может быть пустой'};
      if(local.startsWith('.') || local.endsWith('.')) return {valid:false, message:'Левая часть не должна начинаться или заканчиваться точкой'};
       if(!/^[A-Za-z0-9._%+\-]+$/.test(local)) return {valid:false, message:'Левая часть содержит недопустимые символы'};

       if(domain.length === 0) return {valid:false, message:'Правая часть (домен) пустая'};
      if(domain.startsWith('.') || domain.endsWith('.')) return {valid:false, message:'Домен не должен начинаться или заканчиваться точкой'};
      if(domain.indexOf('..') !== -1) return {valid:false, message:'Домен не должен содержать последовательность ".."'};
       if(!/^[A-Za-z0-9.\-]+$/.test(domain)) return {valid:false, message:'Домен содержит недопустимые символы'};
      if(domain.indexOf('.') === -1) return {valid:false, message:'Домен должен содержать хотя бы одну точку'};

      const domainParts = domain.split('.');
      if(domainParts.some(part => part.length === 0)) return {valid:false, message:'В домене нет пустых частей (нет ".." или точек на краю)'};

      const tld = domainParts[domainParts.length - 1];
      if(!/^[A-Za-z]{2,}$/.test(tld)) return {valid:false, message:'Последняя часть (зона) должна быть из букв и минимум 2 символа'};

      return {valid:true, message:'Ok'};
    }

    function update(){
      const value = input.value;
      if(value.length === 0){
        setState('neutral','\u00A0');
        sendBtn.disabled = true;
        return;
      }

      const result = validateEmail(value);
      if(result.valid){
        setState('valid','Ok');
        sendBtn.disabled = false;
      } else {
        setState('invalid', result.message);
        sendBtn.disabled = true;
      }
    }

     input.addEventListener('input', update);

    // also validate on blur to trim accidental spaces visually
    input.addEventListener('blur', () => {
       update();
    });

    document.getElementById('emailForm').addEventListener('submit', (e) =>{
      e.preventDefault();
      const value = input.value;
      const result = validateEmail(value);
      if(result.valid){
        alert('Введённый e-mail: ' + value);
      } else {
         setState('invalid', result.message);
        sendBtn.disabled = true;
      }
    });

      input.addEventListener('keydown', (e)=>{
      if(e.key === 'Enter'){
        e.preventDefault();
        if(!sendBtn.disabled) sendBtn.click();
      }
    });