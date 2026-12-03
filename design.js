/* Layout and presentation only. Academic records remain owned by app.js. */
(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const h = escapeAttribute;
  const dashboard = $('#dashboardView');
  const compass = '<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M16 2v5m0 18v5M2 16h5m18 0h5" stroke="currentColor" stroke-width="1.5"/><circle cx="16" cy="16" r="10" stroke="currentColor" stroke-width="1.5"/><path d="m20 12-2 6-6 2 2-6 6-2Z" fill="currentColor"/></svg>';
  const nav = $('.bottom-nav');
  nav.insertAdjacentHTML('afterbegin', `<div class="brand-lockup">${compass}<div><b>rumo<span> / </span></b><small>ACADÊMICO</small></div></div><span class="nav-section-label">ACOMPANHAMENTO</span>`);
  nav.querySelector('[data-tab="flow"]').insertAdjacentHTML('beforebegin', '<span class="nav-section-label secondary-nav-label">PLANEJAMENTO</span>');
  nav.insertAdjacentHTML('beforeend', '<div class="sidebar-footer"><span>Engenharia Naval</span><small>Matriz ENV_2013</small><button class="sidebar-config" type="button" aria-label="Abrir configurações do curso"><i data-lucide="settings-2"></i></button></div>');
  $('.sidebar-config').onclick = () => $('#settingsToggle').click();
  $('.eyebrow').textContent = 'ESPAÇO ACADÊMICO';
  $('.top-actions').insertAdjacentHTML('beforebegin', '<span class="header-date" id="headerDate"></span>');
  $('#headerDate').textContent = new Intl.DateTimeFormat('pt-BR', { day:'numeric', month:'long', timeZone:'America/Manaus' }).format(new Date());
  $('.semester-strip').classList.add('legacy-semester');
  const hero = document.createElement('section');
  hero.className = 'course-hero'; hero.setAttribute('aria-label','Progresso do curso');
  hero.innerHTML = `<div class="course-intro"><div class="course-kicker"><span class="course-label">GRADUAÇÃO</span><span id="courseTerm"></span></div><h2>Engenharia<br>Naval<span>.</span></h2><p id="courseDescription"></p><div class="course-actions"><button type="button" class="primary-button" data-go="schedule"><i data-lucide="calendar-range"></i>Planejar semestre</button><button type="button" class="text-link" data-go="flow">Explorar matriz</button></div></div><div class="course-progress"><div class="progress-heading"><span>Integralização do curso</span><span class="progress-caption">POR CRÉDITOS</span></div><div id="heroProgressMount"></div><div class="credit-scale"><span>INÍCIO</span><span>CONCLUSÃO</span></div><div class="hero-credit-detail" id="heroCreditDetail"></div></div>`;
  dashboard.prepend(hero);
  const progress = $('#completionPct').closest('.metric');
  $('#heroProgressMount').append(progress);
  progress.querySelector('span').remove();
  progress.querySelector('.progress-track').insertAdjacentHTML('beforebegin','<div class="progress-segments" aria-hidden="true">'+Array.from({length:40},()=>'<span></span>').join('')+'</div>');
  $('#creditsDone').closest('.metric').hidden = true;
  const row = $('.dashboard-metrics');
  const names = [['subjectsDone','Disciplinas concluídas','book-open'],['courseCoef','Coeficiente acadêmico','chart-no-axes-combined'],['graduationDate','Conclusão estimada','graduation-cap'],['lateCount','Disciplinas em atraso','circle-alert']];
  for (const [id,title,icon] of names) {
    const metric = $('#'+id).closest('.metric');
    metric.querySelector('span').textContent=title;
    metric.insertAdjacentHTML('afterbegin',`<i data-lucide="${icon}"></i>`);
    row.append(metric);
  }
  $('.planner-panel .panel-heading').append($('#finishTermBtn'));
  const focus = $('.focus-grid');
  focus.querySelector('.panel:first-child .panel-heading').insertAdjacentHTML('beforebegin','<span class="section-overline">SUA AGENDA</span>');
  focus.querySelector('.panel:first-child .panel-heading').insertAdjacentHTML('afterend','<div class="agenda-week" id="agendaWeek" aria-label="Entregas nesta semana"></div>');
  focus.querySelector('.panel:last-child .panel-heading').insertAdjacentHTML('beforebegin','<span class="section-overline">PRESENÇA</span>');
  focus.querySelector('.panel:last-child h2').textContent='Frequência';
  const current = document.createElement('section');
  current.className='current-course-panel panel';
  current.innerHTML='<div class="current-course-heading"><div><span class="section-overline">SEMESTRE ATUAL</span><h2>Disciplinas em andamento</h2></div><button class="text-link" type="button" data-go="subjects">Todas as disciplinas</button></div><div id="currentCourseRows"></div>';
  focus.after(current);
  const summary=$('.summary-grid');
  const details=document.createElement('details');details.className='matrix-details';details.innerHTML='<summary>Situação da matriz curricular <span>Disciplinas liberadas e pendências</span><i data-lucide="chevron-down"></i></summary>';
  summary.before(details);details.append(summary);
  $('.settings-wrap').hidden=true;
  $('#settingsToggle').onclick=()=>{
    setMainTab('dashboard');$('h1').textContent='Visão geral';const w=$('.settings-wrap');w.hidden=false;w.open=!w.open;if(w.open)w.scrollIntoView({block:'center',behavior:'smooth'});
  };
  document.addEventListener('click',event=>{
    if(event.target.closest('[data-new-delivery]')) $('#addTaskBtn').click();
    const day=event.target.closest('[data-deadline-date]');if(day)document.dispatchEvent(new CustomEvent('rumo:date-filter',{detail:day.dataset.deadlineDate}));
    const edit=event.target.closest('[data-course-edit]');if(edit)openSubjectDialog(state.subjects.find(s=>s.id===edit.dataset.courseEdit));
  });
  function update() {
    const settings=state.settings;
    $('#courseTerm').textContent=`${settings.currentPeriod}º período · ${settings.semesterLabel}`;
    const start=settings.startDate?.slice(0,4)||'—';
    $('#courseDescription').textContent=`Matriz ENV_2013 · Ingresso em ${start}`;
    const pct=Number.parseInt($('#completionPct').textContent)||0;
    document.querySelectorAll('.progress-segments span').forEach((segment,i)=>segment.classList.toggle('filled',i<Math.round(pct*.4)));
    const credits=$('#creditsDone').textContent.split('/').map(s=>s.trim());
    $('#heroCreditDetail').innerHTML=`<span><b>${h(credits[0])}</b> créditos adquiridos</span><span><b>${Math.max(0,Number(credits[1])-Number(credits[0]))}</b> para concluir</span>`;
    const list=termSubjects();
    $('#currentCourseRows').innerHTML=list.length?`<div class="course-table-head"><span>DISCIPLINA</span><span>CRÉDITOS</span><span>FREQUÊNCIA</span><span></span></div>`+list.map(s=>{
      const freq=frequency(s,totalAbsences(s.id));
      return `<button class="current-course-row" type="button" data-course-edit="${h(s.id)}" aria-label="Editar ${h(s.name)}"><span class="course-cell"><span class="course-monogram" aria-hidden="true">${h(s.code.replace('EST','').slice(0,2))}</span><span><strong>${h(s.name)}</strong><small>${h(s.code)}</small></span></span><span class="course-credit">${s.credits}<small> cr</small></span><span class="course-frequency ${freq<80?'at-risk':''}"><span>${freq.toFixed(0)}%</span><span class="mini-track"><span style="width:${freq}%"></span></span></span><i data-lucide="ellipsis"></i></button>`;
    }).join(''):'<div class="quiet-empty">Nenhuma disciplina em curso. Atualize a situação na sua matriz.</div>';
    const now=new Date(new Intl.DateTimeFormat('en-CA',{timeZone:'America/Manaus',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())+'T12:00:00');
    const monday=new Date(now);monday.setDate(now.getDate()-((now.getDay()+6)%7));
    const upcoming=Array.isArray(state.tasks)?state.tasks.filter(t=>!t.done):[];
    $('#agendaWeek').innerHTML=Array.from({length:7},(_,i)=>{
      const date=new Date(monday);date.setDate(monday.getDate()+i);
      const key=`${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
      const count=upcoming.filter(t=>t.due===key).length;
      return `<button type="button" class="week-day ${date.toDateString()===now.toDateString()?'today':''}" data-go="tasks" data-deadline-date="${key}" aria-label="${date.toLocaleDateString('pt-BR')}: ${count} entregas"><span>${['SEG','TER','QUA','QUI','SEX','SÁB','DOM'][i]}</span><b>${date.getDate()}</b><span class="day-marker ${count?'has-delivery':''}">${count||'·'}</span></button>`;
    }).join('');
    $('#semesterSummary').textContent=`${list.length} disciplinas em curso`;
    window.lucide?.createIcons();
  }
  document.addEventListener('rumo:refresh',update);
  update();
})();
