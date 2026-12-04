/* Prot�tipo demonstrativo, sem depend�ncias externas. */
(function () {
  'use strict';
  var main = document.getElementById('main');
  var overlay = document.getElementById('overlay');
  var sheetContent = document.getElementById('sheet-content');
  var activeProfile = 'Ana';

  function icon(name) {
    var paths = {
      family: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.4"/><path d="M3 20c.4-4 2.4-6 6-6s5.6 2 6 6m0-5c3-.5 5.2 1 6 4"/>',
      calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m4 7 3 3 5-6"/>',
      book: '<path d="M12 6C9 3 5 3 2 4v16c4-1 7-1 10 2m0-16c3-3 7-3 10-2v16c-4-1-7-1-10 2m0-14v16"/>',
      campaign: '<path d="m3 11 18-6-3 14-7-5-4 3v-6zM7 17l1 4"/>',
      pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
      game: '<path d="M6 9h12a4 4 0 0 1 3.8 5.2l-1 3.2a2 2 0 0 1-3.3.8l-2-2.2h-7l-2 2.2a2 2 0 0 1-3.3-.8l-1-3.2A4 4 0 0 1 6 9Z"/><path d="M7 12v4m-2-2h4m8-1h.01M18 15h.01"/>',
      help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.6 2.6 0 1 1 4.7 1.5c-.7.8-2.2 1.1-2.2 2.7m0 3.1h.01"/>',
      arrow: '<path d="m9 18 6-6-6-6"/>',
      check: '<path d="m5 12 4 4L19 6"/>',
      alert: '<path d="M12 3 2.8 20h18.4L12 3Z"/><path d="M12 9v4m0 3h.01"/>'
    };
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (paths[name] || paths.help) + '</svg>';
  }

  function avatar(kind) {
    if (kind === 'child') return '<svg class="person-avatar" viewBox="0 0 120 120" role="img" aria-label="Ilustra\u00e7\u00e3o de Lia"><circle cx="60" cy="60" r="58" fill="#d9f2ff"/><path d="M23 73c-3-26 10-47 37-47s40 21 37 47l-9 19H32Z" fill="#51331e"/><path d="M38 39c11-14 37-15 48 2 6 9 4 31-2 43-5 10-13 16-24 16S41 94 35 83c-7-14-6-34 3-44Z" fill="#f5a66f"/><path d="M34 51c2-21 14-31 30-31 17 0 29 13 29 33-8-4-14-13-18-21-9 9-23 15-41 15Z" fill="#55341e"/><path d="M34 50c-4 18-4 32 5 43-14-5-23-20-20-36 2-12 8-24 18-31Z" fill="#55341e"/><path d="M89 50c5 16 4 31-4 43 16-7 22-25 16-41-3-10-8-17-15-22Z" fill="#55341e"/><circle cx="45" cy="66" r="3" fill="#162c2c"/><circle cx="73" cy="66" r="3" fill="#162c2c"/><path d="M49 79c7 7 15 7 22 0" fill="none" stroke="#8f442a" stroke-width="2.5" stroke-linecap="round"/><path d="M82 26c8-11 21-4 17 5 11-3 14 8 6 13-9 6-20-2-23-18Z" fill="#f4ce31"/><path d="M39 103c5 7 14 10 22 10s17-3 22-10" fill="#ffc928"/></svg>';
    return '<svg class="person-avatar" viewBox="0 0 120 120" role="img" aria-label="Ilustra\u00e7\u00e3o de Ana"><circle cx="60" cy="60" r="58" fill="#d9f3c8"/><path d="M22 70c-3-27 12-49 38-49s41 22 38 49l-8 26H30Z" fill="#563522"/><path d="M39 37c10-13 34-15 46 1 7 10 5 32-2 45-5 10-13 15-23 15S42 93 36 82c-7-13-6-34 3-45Z" fill="#f6ad78"/><path d="M34 48c1-20 14-31 30-31 17 0 29 13 29 34-9-5-15-13-20-22-9 10-23 16-40 16Z" fill="#54331f"/><path d="M35 45c-10 11-14 28-10 42l10 12c-14-4-22-17-20-33 1-13 7-24 20-33Z" fill="#54331f"/><path d="M89 43c10 12 14 28 9 44l-10 12c14-5 21-18 19-34-1-12-7-23-18-31Z" fill="#54331f"/><circle cx="46" cy="64" r="3" fill="#182d28"/><circle cx="73" cy="64" r="3" fill="#182d28"/><path d="M49 78c7 7 15 7 22 0" fill="none" stroke="#914c31" stroke-width="2.5" stroke-linecap="round"/><circle cx="31" cy="77" r="5" fill="#f5d34a"/><path d="M37 103c6 8 14 11 23 11s17-3 23-11" fill="#36a852"/></svg>';
  }

  var modules = [
    { id: 'caderneta', title: 'Caderneta', desc: 'Acompanhe as vacinas da sua fam\u00edlia.', icon: 'calendar', color: 'mint' },
    { id: 'educacao', title: 'Educa\u00e7\u00e3o', desc: 'Informa\u00e7\u00f5es confi\u00e1veis sobre vacina\u00e7\u00e3o.', icon: 'book', color: 'blue' },
    { id: 'campanhas', title: 'Campanhas', desc: 'Veja as a\u00e7\u00f5es de vacina\u00e7\u00e3o em andamento.', icon: 'campaign', color: 'blue' },
    { id: 'bairro', title: 'Bairro Vida Protegida', desc: 'Saiba o que tem perto de voc\u00ea na sua regi\u00e3o.', icon: 'pin', color: 'mint' },
    { id: 'lembretes', title: 'Acompanhamento e lembretes', desc: 'Organize datas e avisos informativos.', icon: 'calendar', color: 'mint', secondary: true }
  ];

  function home() {
    var cards = modules.filter(function (m) { return m.id !== 'tea'; }).map(function (m) {
      return '<button class="module-card ' + m.color + '" type="button" data-page="' + m.id + '"><span class="module-top"><span class="module-icon">' + icon(m.icon) + '</span><span class="module-title">' + m.title + '</span><span class="chevron">\u203a</span></span><span class="module-desc">' + m.desc + '</span></button>';
    }).join('');
    main.innerHTML = '<h1 class="greeting">Ol\u00e1, ' + activeProfile + '!</h1><p class="intro">Como podemos ajudar sua fam\u00edlia hoje?</p>' +
      '<section class="family-panel"><h2 class="section-title">' + icon('family') + 'Perfis da fam\u00edlia</h2><div class="profile-grid">' +
      '<article class="profile-card ' + (activeProfile === 'Ana' ? 'selected' : '') + '">' + avatar('adult') + '<h3 class="profile-name">Ana</h3><span class="role-pill">Respons\u00e1vel</span><button class="access-profile" type="button" data-profile="Ana">Acessar perfil ' + icon('arrow') + '</button></article>' +
      '<article class="profile-card ' + (activeProfile === 'Lia' ? 'selected' : '') + '">' + avatar('child') + '<h3 class="profile-name">Lia</h3><span class="role-pill child">Crian\u00e7a</span><button class="access-profile" type="button" data-profile="Lia">Acessar perfil ' + icon('arrow') + '</button></article></div></section>' +
      '<section class="module-grid" aria-label="M\u00f3dulos principais">' + cards + '</section>' +
      '<button class="more-link" type="button" data-action="more">Outros recursos ' + icon('arrow') + '</button>' +
      '<aside class="care-banner"><p>Informa\u00e7\u00e3o clara<br>para cuidar melhor.</p><img class="family-illustration" src="assets/familia.svg" alt="Fam&iacute;lia reunida: dois respons&aacute;veis, uma filha mais velha e um filho mais novo"></aside>';
    setNav('home');
  }

  function pageHead(title, backPage) { return '<div class="page-head"><button class="back-button" type="button" data-page="' + (backPage || 'home') + '" aria-label="Voltar">\u2039</button><h1>' + title + '</h1></div>'; }
  function item(title, subtitle, status) {
    return '<article class="record"><span class="record-icon">' + icon('calendar') + '</span><span class="record-text"><strong>' + title + '</strong><span>' + subtitle + '</span></span><span class="status">' + status + '</span></article>';
  }
  function renderPage(id) {
    if (id === 'home') return home();
    if (id === 'family') { setNav('family'); openSheet('Perfis da fam\u00edlia', '<button class="sheet-link" type="button" data-profile="Ana">' + avatar('adult') + '<span>Ana &middot; Respons\u00e1vel</span>' + icon('arrow') + '</button><button class="sheet-link" type="button" data-profile="Lia">' + avatar('child') + '<span>Lia &middot; Crian\u00e7a</span>' + icon('arrow') + '</button>'); return; }
    if (id === 'help') { setNav('help'); openSheet('Ajuda', '<p class="small">Este prot\u00f3tipo apresenta conte\u00fado demonstrativo. Para orienta\u00e7\u00f5es sobre vacinas, consulte uma unidade de sa\u00fade ou os canais oficiais do Minist\u00e9rio da Sa\u00fade.</p><button class="sheet-link" type="button" data-action="close-overlay"><span>Perguntas frequentes</span>' + icon('arrow') + '</button>'); return; }
    var html = '';
    if (id === 'lembretes') html = pageHead('Acompanhamento e lembretes') + familySpotlight('Rotina de cuidado', 'A familia se organiza e acompanha cada visita.', 'calendar') + '<p class="intro">Organize datas informadas pela fam&iacute;lia. Este prot&oacute;tipo n&atilde;o envia notifica&ccedil;&otilde;es nem avalia atrasos.</p><div class="notice"><span class="notice-icon">' + icon('alert') + '</span><span>Datas e calend&aacute;rios vacinais devem ser confirmados com a caderneta oficial e a equipe de sa&uacute;de.</span></div>' + item('Pr&oacute;xima consulta', 'Nenhuma data informada', 'Sem data') + item('Aviso configur&aacute;vel', 'Apenas exemplo de interface', 'Demo') + '<button class="primary-action" type="button" data-action="notice">Configurar lembrete demonstrativo</button>';
    if (id === 'tea') html = pageHead('Preparar uma visita') + familySpotlight('Uma visita em fam&iacute;lia', 'Os personagens acompanham a crianca na prepara&ccedil;&atilde;o para o atendimento.', 'family') + '<p class="intro">Sequ&ecirc;ncia visual de exemplo para antecipar etapas de uma visita a um servi&ccedil;o de sa&uacute;de.</p>' + topic('1. Preparar os documentos', 'Separe a caderneta e os documentos que a fam&iacute;lia costuma levar.', '&#128196;') + topic('2. Chegar ao local', 'Observe o espa&ccedil;o e combine com a crian&ccedil;a o que vai acontecer.', '&#128205;') + topic('3. Conversar com a equipe', 'O profissional pode explicar cada etapa antes de realiz&aacute;-la.', '&#128172;') + topic('4. Finalizar e voltar para casa', 'Combine uma forma tranquila de encerrar a visita.', '&#127968;') + '<button class="primary-action" type="button" data-action="low-stim">Ativar modo com menos est&iacute;mulos</button><p class="small">Cada crian&ccedil;a tem necessidades pr&oacute;prias. Personalize esta sequ&ecirc;ncia com a fam&iacute;lia e a equipe.</p>';
    if (id === 'caderneta') html = pageHead('Caderneta da fam\u00edlia') + familySpotlight('Caderneta em fam&iacute;lia', 'A fam&iacute;lia confere os registros e conversa com a equipe de sa&uacute;de.', 'calendar') + '<div class="notice"><span class="notice-icon">' + icon('alert') + '</span><span>Registros ilustrativos. Confirme datas e doses na caderneta oficial e com a equipe de sa\u00fade.</span></div><div class="info-card"><strong>Perfil selecionado: ' + activeProfile + '</strong><p>Resumo demonstrativo de acompanhamento vacinal.</p></div>' + item('Vacina de rotina', 'Registro de exemplo &middot; conferir caderneta', 'Conferir') + item('Pr\u00f3xima visita', 'Data a confirmar com a unidade de sa\u00fade', 'Planejar') + '<button class="primary-action" type="button" data-action="notice">Adicionar registro demonstrativo</button>';
    if (id === 'educacao') html = pageHead('Educa&ccedil;&atilde;o') + familySpotlight('Aprender em fam&iacute;lia', 'Pais e filhos descobrem informa&ccedil;&otilde;es juntos.', 'book') + '<p class="intro">Conte&uacute;do simples para apoiar conversas com profissionais de sa&uacute;de.</p>' + topicLink('M&atilde;es de primeira viagem', 'Dicas para se preparar para a vacina&ccedil;&atilde;o do beb&ecirc;.', 'family', 'educacao-maes') + topicLink('Gestantes', 'Informa&ccedil;&otilde;es para conversar com a equipe de pr&eacute-natal.', 'calendar', 'educacao-gestantes') + topic('Vacinas na inf&acirc;ncia', 'Organize os registros e as perguntas que deseja levar &agrave; consulta.') + topic('Mitos e fatos', 'Aprenda a identificar informa&ccedil;&otilde;es confi&aacute;veis e fontes oficiais.') + validationNote();
    if (id === 'educacao-maes') html = pageHead('M&atilde;es de primeira viagem', 'educacao') + familySpotlight('A fam&iacute;lia se prepara', 'A respons&aacute;vel e os filhos combinam as d&uacute;vidas para levar &agrave; consulta.', 'family') + '<p class="intro">Um roteiro acolhedor para ajudar a fam&iacute;lia a se preparar para conversar com a equipe de sa&uacute;de.</p>' + infoCard('Antes da visita', 'Leve a caderneta da crian&ccedil;a e anote suas d&uacute;vidas. Conte ao profissional sobre condi&ccedil;&otilde;es de sa&uacute;de, alergias conhecidas ou rea&ccedil;&otilde;es anteriores importantes para a avalia&ccedil;&atilde;o.') + infoCard('Durante o atendimento', 'Pe&ccedil;a que expliquem quais registros est&atilde;o sendo feitos, os cuidados esperados depois da aplica&ccedil;&atilde;o e quando a fam&iacute;lia deve procurar orienta&ccedil;&atilde;o.') + infoCard('Depois', 'Confira se a caderneta foi atualizada e pergunte qual &eacute; o pr&oacute;ximo acompanhamento recomendado para a crian&ccedil;a.') + validationNote();
    if (id === 'educacao-gestantes') html = pageHead('Gestantes', 'educacao') + familySpotlight('Apoio durante o pr&eacute;-natal', 'A fam&iacute;lia acompanha a gestante em cada conversa com a equipe.', 'calendar') + '<p class="intro">Informa&ccedil;&otilde;es para apoiar o di&aacute;logo sobre vacina&ccedil;&atilde;o durante o pr&eacute-natal.</p>' + infoCard('Converse no pr&eacute-natal', 'Pergunte &agrave; equipe quais vacinas s&atilde;o recomendadas para o seu caso e em que momento devem ser consideradas. As orienta&ccedil;&otilde;es dependem das recomenda&ccedil;&otilde;es oficiais vigentes e da avalia&ccedil;&atilde;o profissional.') + infoCard('Leve seus registros', 'Tenha em m&atilde;os a caderneta de vacina&ccedil;&atilde;o e o cart&atilde;o do pr&eacute-natal. Se n&atilde;o souber se recebeu alguma dose, informe isso ao profissional.') + infoCard('Tire suas d&uacute;vidas', 'Voc&ecirc; pode perguntar sobre benef&iacute;cios, poss&iacute;veis rea&ccedil;&otilde;es, intervalo entre doses e como registrar o atendimento.') + validationNote();
    if (id === 'campanhas') html = pageHead('Campanhas') + familySpotlight('A fam&iacute;lia na comunidade', 'Os quatro personagens participam das a&ccedil;&otilde;es de cuidado do bairro.', 'pin') + '<p class="intro">Acompanhe informa\u00e7\u00f5es locais e confirme os detalhes com a unidade respons\u00e1vel.</p>' + topic('A\u00e7\u00e3o de vacina\u00e7\u00e3o', 'Exemplo de campanha comunit\u00e1ria. Data, p\u00fablico e local a confirmar.', '??') + topic('Dia da comunidade', 'Consulte os canais da prefeitura para conferir a programa\u00e7\u00e3o atualizada.', '??') + '<button class="primary-action" type="button" data-action="notice">Ver campanhas pr\u00f3ximas</button>';
    if (id === 'bairro') html = pageHead('Bairro Vida Protegida') + familySpotlight('Explorar o bairro', 'A fam&iacute;lia conhece os pontos de apoio da comunidade.', 'pin') + '<p class="intro">Servi\u00e7os e pontos de apoio perto de voc\u00ea.</p><svg class="map-illustration" viewBox="0 0 420 190" aria-label="Mapa ilustrativo do bairro"><rect width="420" height="190" rx="20" fill="#e3f5fb"/><path d="M-10 42 430 117M56-10l104 220m160-220L220 200M-10 145 430 50" stroke="#fff" stroke-width="18"/><path d="M0 130 420 65" stroke="#c4eab7" stroke-width="8"/><circle cx="115" cy="84" r="12" fill="#188044"/><circle cx="255" cy="112" r="12" fill="#075c5b"/><circle cx="328" cy="61" r="12" fill="#188044"/><text x="115" y="89" text-anchor="middle" fill="white" font-size="12">+</text><text x="255" y="117" text-anchor="middle" fill="white" font-size="12">+</text><text x="328" y="66" text-anchor="middle" fill="white" font-size="12">+</text></svg>' + place('Unidade de sa\u00fade', 'Localiza\u00e7\u00e3o ilustrativa &middot; endere\u00e7o a confirmar') + place('Ponto de apoio comunit\u00e1rio', 'Exemplo de servi\u00e7o &middot; disponibilidade a confirmar') + '<div class="notice"><span class="notice-icon">' + icon('alert') + '</span><span>O mapa n\u00e3o usa sua localiza\u00e7\u00e3o nem apresenta endere\u00e7os reais.</span></div>';
    if (id === 'jogos') html = pageHead('Jogos e atividades') + familySpotlight('Brincar e aprender', 'Pais e filhos conversam sobre cuidado por meio de atividades.', 'game') + '<p class="intro">Atividades educativas demonstrativas para conversar sobre cuidado e vacina\u00e7\u00e3o.</p>' + topic('Quiz da prote\u00e7\u00e3o', 'Responda perguntas educativas com a fam\u00edlia.', '??') + topic('Mem\u00f3ria das vacinas', 'Encontre pares e aprenda palavras relacionadas \u00e0 sa\u00fade.', '??') + '<button class="primary-action" type="button" data-action="notice">Come\u00e7ar atividade demonstrativa</button>';
    if (id === 'jogos') html += '<button class="more-link" type="button" data-page="tea">Preparar uma visita com recursos visuais ' + icon('arrow') + '</button>';
    main.innerHTML = html;
    setNav('home');
    main.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function topic(title, text) {
    var label = title.toLowerCase();
    var symbol = /quiz|mem/.test(label) ? 'game' : /a\u00e7|dia|campanha/.test(label) ? 'campaign' : /preparar|documento/.test(label) ? 'calendar' : /chegar|visita/.test(label) ? 'pin' : /conversar/.test(label) ? 'family' : 'book';
    return '<article class="topic-card"><span class="topic-icon">' + icon(symbol) + '</span><div><strong>' + title + '</strong><p>' + text + '</p></div></article>';
  }
  function topicLink(title, text, symbol, page) { return '<button class="topic-card topic-link" type="button" data-page="' + page + '"><span class="topic-icon">' + icon(symbol) + '</span><span class="topic-copy"><strong>' + title + '</strong><span class="topic-description">' + text + '</span></span><span class="chevron">&rsaquo;</span></button>'; }
  function infoCard(title, text) { return '<article class="info-card"><strong>' + title + '</strong><p>' + text + '</p></article>'; }
  function validationNote() { return '<div class="source-note"><strong>Conte&uacute;do demonstrativo</strong><br>As informa&ccedil;&otilde;es precisam ser revisadas por profissionais de sa&uacute;de e conferidas com as recomenda&ccedil;&otilde;es oficiais vigentes antes de serem usadas como orienta&ccedil;&atilde;o.</div>'; }
function familySpotlight(label, caption, symbol) { return '<aside class="family-scene"><div class="family-scene-copy"><span class="scene-badge">' + icon(symbol) + label + '</span><p>' + caption + '</p></div><img src="assets/familia.svg" alt="Os mesmos dois respons&aacute;veis, a filha mais velha e o filho mais novo" loading="lazy"></aside>'; }
  function place(title, text) { return '<article class="place-card"><strong>' + title + '</strong><p>' + text + '</p></article>'; }
  function setNav(key) {
    document.querySelectorAll('.nav-item').forEach(function (el) { var active = el.getAttribute('data-nav') === key; el.classList.toggle('is-active', active); if (active) el.setAttribute('aria-current', 'page'); else el.removeAttribute('aria-current'); });
  }
  function openSheet(title, content) {
    document.getElementById('sheet-title').textContent = title;
    sheetContent.innerHTML = content;
    overlay.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeSheet() { overlay.hidden = true; document.body.style.overflow = ''; }
  document.addEventListener('click', function (event) {
    var pageButton = event.target.closest('[data-page]');
    var profileButton = event.target.closest('[data-profile]');
    var navButton = event.target.closest('[data-nav]');
    var actionButton = event.target.closest('[data-action]');
    if (pageButton) { closeSheet(); renderPage(pageButton.getAttribute('data-page')); }
    else if (profileButton) { activeProfile = profileButton.getAttribute('data-profile'); closeSheet(); home(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    else if (navButton) { var nav = navButton.getAttribute('data-nav'); if (nav === 'home') { closeSheet(); home(); } else renderPage(nav); }
    else if (actionButton) {
      var action = actionButton.getAttribute('data-action');
      if (action === 'home') { closeSheet(); home(); }
      if (action === 'profile') openSheet('Perfis da fam\u00edlia', '<button class="sheet-link" type="button" data-profile="Ana">' + avatar('adult') + '<span>Ana &middot; Respons\u00e1vel</span>' + icon('arrow') + '</button><button class="sheet-link" type="button" data-profile="Lia">' + avatar('child') + '<span>Lia &middot; Crian\u00e7a</span>' + icon('arrow') + '</button>');
      if (action === 'more') openSheet('Mais recursos', '<button class="sheet-link" type="button" data-page="jogos">' + icon('game') + '<span>Jogos e atividades</span>' + icon('arrow') + '</button><button class="sheet-link" type="button" data-nav="help">' + icon('help') + '<span>Ajuda e orienta\u00e7\u00f5es</span>' + icon('arrow') + '</button>');
      if (action === 'low-stim') { document.body.classList.toggle('calm-mode'); actionButton.textContent = document.body.classList.contains('calm-mode') ? 'Desativar modo com menos estimulos' : 'Ativar modo com menos estimulos'; }
      if (action === 'close-overlay') closeSheet();
      if (action === 'notice') openSheet('Recurso demonstrativo', '<p>Esta intera\u00e7\u00e3o \u00e9 apenas ilustrativa. O prot\u00f3tipo n\u00e3o salva dados nem envia informa\u00e7\u00f5es.</p><button class="primary-action" type="button" data-action="close-overlay">Entendi</button>');
    }
  });
  document.addEventListener('keydown', function (event) { if (event.key === 'Escape' && !overlay.hidden) closeSheet(); });
  home();
}());

