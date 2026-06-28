  // Typing terminal effect
  const output = document.getElementById('term-output');
  const jsonLines = [
    ['{', ''],
    ['  "name"', '"Bhavana S N"'],
    ['  "role"', '"Java / Backend Developer"'],
    ['  "company"', '"Tata Consultancy Services"'],
    ['  "experience"', '"2+ years"'],
    ['  "stack"', '["Java","Spring Boot","Spring Data JPA","MySQL"]'],
    ['  "status"', '"available_for_hire"'],
    ['}', '']
  ];

  function escapeHtml(s){
    return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }

  function buildLineHtml(key, val){
    if(key === '{' || key === '}') return key;
    const k = `<span class="json-key">${escapeHtml(key)}</span>`;
    const colon = `<span class="json-punc">: </span>`;
    const v = `<span class="json-str">${escapeHtml(val)}</span>`;
    return k + colon + v + `<span class="json-punc">,</span>`;
  }

  let lineIdx = 0;
  let charIdx = 0;
  let currentRendered = [];

  function typeNext(){
    if(lineIdx >= jsonLines.length){
      output.innerHTML = currentRendered.join('\n') + '<span class="cursor"></span>';
      return;
    }
    const [key, val] = jsonLines[lineIdx];
    const fullLineText = key === '{' || key === '}' ? key : key + ': ' + val;
    const fullHtml = buildLineHtml(key, val);

    if(charIdx === 0){
      currentRendered.push('');
    }

    charIdx++;
    // reveal proportionally using a temp plain-text slice, then swap to styled line when done
    const progress = charIdx / fullLineText.length;
    if(progress >= 1){
      currentRendered[currentRendered.length-1] = fullHtml;
      output.innerHTML = currentRendered.join('\n') + '<span class="cursor"></span>';
      lineIdx++;
      charIdx = 0;
      setTimeout(typeNext, 90);
    } else {
      const slice = fullLineText.slice(0, charIdx);
      currentRendered[currentRendered.length-1] = escapeHtml(slice);
      output.innerHTML = currentRendered.join('\n') + '<span class="cursor"></span>';
      setTimeout(typeNext, 16 + Math.random()*18);
    }
  }
  setTimeout(typeNext, 500);

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, {threshold:0.15});
  revealEls.forEach(el=>io.observe(el));
