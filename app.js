(() => {
  'use strict';
  const D = window.SITE_DATA;
  const main = document.querySelector('#main-content');
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const safeURL = value => {
    const text=String(value||'');
    return (/^(https:\/\/|assets\/|\.\/assets\/)/i.test(text)||/^data:image\/(webp|png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(text)) ? esc(text) : '';
  };
  const wa = message => `https://wa.me/${D.brand.whatsapp.replace(/\D/g,'')}?text=${encodeURIComponent(message)}`;
  const money = value => Number.isFinite(Number(value)) ? new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(Number(value)) : 'Consulte as condições';
  const ext = 'target="_blank" rel="noopener noreferrer"';
  const icons = {
    cap:'<path d="m2 9 10-5 10 5-10 5L2 9Z"/><path d="M6 11v6c4 3 8 3 12 0v-6M22 9v7"/>',
    sun:'<circle cx="12" cy="10" r="4"/><path d="M12 2V1M4 4l1.5 1.5M20 4l-1.5 1.5M2 10h2M20 10h2M3 17c4-3 5 3 9 0s5 3 9 0M3 21c4-3 5 3 9 0s5 3 9 0"/>',
    sprout:'<path d="M12 22V11M12 14C5 14 3 10 3 4c6 0 9 4 9 10ZM12 17c7 0 9-4 9-10-6 0-9 4-9 10Z"/>',
    arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>', diagonal:'<path d="M6 18 18 6M6 6h12v12"/>',
    heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
    book:'<path d="M12 5v15M3 4c4-1 6 0 9 2 3-2 5-3 9-2v14c-4-1-6 0-9 2-3-2-5-3-9-2V4Z"/>',
    bag:'<path d="M5 7h14l1 14H4L5 7Z"/><path d="M8 8V6a4 4 0 0 1 8 0v2"/>',
    people:'<circle cx="9" cy="7" r="3"/><path d="M3 21v-4a6 6 0 0 1 12 0v4M16 4a3 3 0 0 1 0 6M18 13a5 5 0 0 1 3 4v4"/>',
    sparkle:'<path d="m12 2 2.9 7.1L22 12l-7.1 2.9L12 22l-2.9-7.1L2 12l7.1-2.9L12 2Z"/>',
    check:'<path d="m5 12 4 4 10-10"/>', home:'<path d="m3 11 9-8 9 8M5 10v11h14V10M9 21v-7h6v7"/>',
    chat:'<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l-2 2V11.5a9.5 9.5 0 0 1 19 0Z"/><path d="M7 11h10M7 15h6"/>',
    map:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    photo:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="1.5"/><path d="m3 17 5-5 4 4 4-6 5 7"/>',
    info:'<circle cx="12" cy="12" r="9"/><path d="M12 10v7M12 7v.5"/>',
    screen:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v4M7 21h10"/>',
    instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7h.01"/>',
    shield:'<path d="m12 2 8 3v7c0 5-8 10-8 10S4 17 4 12V5l8-3Z"/><path d="m8 12 3 3 5-6"/>'
  };
  const icon = (name,size=23) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.sparkle}</svg>`;
  const flower = `<svg class="small-flower" width="85" height="85" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true"><path d="M50 50C5 15 39-7 50 38c11-45 45-23 0 12 45-35 67 0 12 0 55 0 33 35-12 12 45 23 11 57 0 0-11 57-45 23 0-12-45 35-67 0-12 0-55 0-33-35 12 0Z"/><circle cx="50" cy="50" r="7"/></svg>`;
  const motifs = {
    listening: `<svg class="art-motif" viewBox="0 0 300 230" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><ellipse cx="145" cy="112" rx="69" ry="91" transform="rotate(27 145 112)"/><ellipse cx="146" cy="112" rx="53" ry="76" transform="rotate(27 146 112)"/><ellipse cx="147" cy="112" rx="36" ry="60" transform="rotate(27 147 112)"/><path d="M143 152c-20-18-26-48-5-63 24-17 41 7 24 22-6 5-17 5-17 15s13 14 11 26c-3 14-14 21-26 20"/><path d="M65 192c40-11 74 30 121 10M203 26l6 12 13 2-9 10 2 14-13-7-12 6 2-14-9-10 14-1Z" opacity=".6"/></svg>`,
    neuro: `<svg class="art-motif" viewBox="0 0 300 230" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><circle cx="158" cy="115" r="79"/><ellipse cx="158" cy="115" rx="40" ry="79"/><ellipse cx="158" cy="115" rx="79" ry="31" transform="rotate(30 158 115)"/><ellipse cx="158" cy="115" rx="79" ry="31" transform="rotate(-30 158 115)"/><path d="m106 60 80 21 20 69-72 29-28-119 100 90-126-39 106-30-52 98" opacity=".65"/><g fill="currentColor" stroke="none"><circle cx="106" cy="60" r="5"/><circle cx="186" cy="81" r="5"/><circle cx="206" cy="150" r="5"/><circle cx="134" cy="179" r="5"/><circle cx="80" cy="111" r="5"/></g><path d="M58 176v20m-10-10h20M245 31v18m-9-9h18" opacity=".5"/></svg>`,
    care: `<svg class="art-motif" viewBox="0 0 300 230" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="150" cy="111" r="87" opacity=".2"/><path d="M88 191c-9-30-11-50 1-63l24-25c10-10 23 1 15 12l-17 23c15-7 27-16 40-18 11-2 19 8 9 14l-29 18c-11 7-15 22-15 39M212 191c9-30 11-50-1-63l-24-25c-10-10-23 1-15 12l17 23c-15-7-27-16-40-18-11-2-19 8-9 14l29 18c11 7 15 22 15 39"/><path d="M150 94s-37-21-37-42c0-23 29-26 37-9 8-17 37-14 37 9 0 21-37 42-37 42Z"/><path d="m80 48 5 9 10 2-8 7 1 11-9-5-9 5 2-11-8-7 11-2Z" opacity=".45"/></svg>`,
    journey: `<svg class="art-motif" viewBox="0 0 300 230" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><circle cx="202" cy="59" r="23"/><path d="M27 162 99 67l63 75 30-42 82 62M56 124l28 4 15-20 15 9 12-17M27 173h247M27 193h247M27 210h247"/><path d="M146 210c31-11 10-22-4-25-11-3-21-6-7-12"/><path d="M33 64h33m-23-15h40M224 94h42" opacity=".5"/><path d="m149 28 3 9 10 3-10 3-3 9-3-9-10-3 10-3Z"/></svg>`
  };
  const motif = type => motifs[type] || motifs.care;
  const eyebrow = text => `<div class="eyebrow"><span class="dot"></span>${esc(text)}</div>`;
  const bread = items => `<nav class="breadcrumb" aria-label="Caminho da página"><a href="#/">Início</a>${items.map((item,i)=>`<span aria-hidden="true">/</span>${item[1]?`<a href="${item[1]}">${esc(item[0])}</a>`:`<span aria-current="page">${esc(item[0])}</span>`}`).join('')}</nav>`;
  const contactButton = (message,label='Conversar pelo WhatsApp',cls='btn-primary') => `<a class="btn ${cls}" href="${wa(message)}" ${ext} aria-label="${esc(label)} (abre o WhatsApp)">${esc(label)} ${icon('diagonal',17)}</a>`;
  const faq = items => `<div class="faq">${items.map(([q,a])=>`<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>`;
  const contactBand = () => `<section class="container" aria-label="Contato"><div class="contact-band"><div><h2>O próximo passo<br>pode ser uma conversa.</h2><p>Conte o que você procura. A equipe ajuda você a conhecer as possibilidades e escolher seu caminho.</p></div>${contactButton('Olá! Conheci o site do Mulheres em Ação e gostaria de saber mais.','Falar com a equipe','btn-white')}</div></section>`;
  const courseCard = (c,i) => `<article class="course-card"><div class="course-art tone-${esc(c.tone)}"><span class="art-kicker">${esc(c.category)}</span><span class="art-number" aria-hidden="true">0${i+1}</span><span class="art-circle" aria-hidden="true"></span>${motif(c.motif)}</div><div class="course-body">${eyebrow('CONHEÇA A PROPOSTA')}<h3>${esc(c.title)}</h3><p>${esc(c.summary)}</p><div class="course-bottom"><small>Consulte as próximas turmas</small><a class="text-link" href="#/formacoes/${esc(c.slug)}" aria-label="Conhecer o curso de ${esc(c.title)}">Conhecer a formação ${icon('arrow',18)}</a></div></div></article>`;
  const initiativeCard = item => `<article class="experience-card"><div class="experience-art tone-${esc(item.tone)}">${motif(item.motif)}<span class="corner-label">MULHERES EM AÇÃO</span></div><div class="experience-body">${eyebrow(item.type)}<h3>${esc(item.title)}</h3><p>${esc(item.summary)}</p><a class="text-link" href="#/experiencias/${esc(item.slug)}">Conhecer a iniciativa ${icon('arrow',18)}</a></div></article>`;
  const empty = (kind,title,description,cta='',note='') => `<div class="empty-panel"><span class="empty-icon">${icon(kind,30)}</span><h2>${esc(title)}</h2><p>${esc(description)}</p>${cta}${note?`<small>${esc(note)}</small>`:''}</div>`;
  const shortcuts = [
    ['cap','Formações','Aprender','formacoes'],
    ['sun','Experiências','Viver juntas','experiencias'],
    ['heart','Acolhimento','Encontrar apoio','acolhimento'],
    ['people','Profissionais','Conhecer o time','profissionais'],
    ['bag','Produtos','Descobrir','produtos'],
    ['sprout','O projeto','Nossa essência','projeto']
  ];
  const groupPicture = (className='') => `<picture class="${className}"><source media="(max-width: 760px)" srcset="assets/comunidade-mobile.webp"><img src="assets/comunidade-desktop.webp" alt="Imagem ilustrativa de mulheres abraçadas, sorrindo e compartilhando um momento de conexão" width="968" height="614" fetchpriority="high" decoding="async"></picture>`;
  const wave = `<svg viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40C280 -25 400 130 720 60S1140 5 1440 65V140H0Z" fill="#e3a3a4"/><path d="M0 80C280 8 450 135 770 75S1150 50 1440 85V140H0Z" fill="#8b3658"/><path d="M0 100C290 24 530 144 850 88S1200 83 1440 103V140H0Z" fill="#681e40"/><path d="M0 79C280 7 450 134 770 74S1150 49 1440 84" fill="none" stroke="#e6bc91" stroke-width="1.4"/></svg>`;
  const professionalCard = p => `<article class="professional-card${p.founder?' professional-founder':''}">${safeURL(p.photo)?`<img src="${safeURL(p.photo)}" alt="${esc(p.photoAlt||p.name)}" width="292" height="318" loading="lazy">`:''}<div><span class="role-label">${esc(p.role)}</span><h2>${esc(p.name)}</h2><p class="professional-specialty">${esc(p.specialty)}</p><p>${esc(p.summary)}</p><a class="text-link" href="#/profissionais/${esc(p.slug)}">Conhecer a profissional ${icon('arrow',18)}</a></div></article>`;
  function home() {
    return `<section class="welcome" aria-labelledby="welcome-title">
      <div class="container welcome-layout">
        <div class="welcome-copy">
          <span class="welcome-kicker">ACOLHER. APRENDER. COMPARTILHAR.</span>
          <h1 id="welcome-title"><span class="desktop-headline">Juntas, a vida<br>ganha <em>novos<br>caminhos.</em></span><span class="mobile-headline">Aqui, você<br><em>faz parte.</em></span></h1>
          <p>Um espaço de acolhimento, conhecimento<br class="desktop-only"> e conexões para a vida.</p>
          <div class="welcome-actions"><a class="btn btn-primary" href="#/projeto">Conheça o projeto ${icon('arrow',18)}</a><a class="text-link" href="#/profissionais">Nosso time ${icon('diagonal',16)}</a></div>
          <span class="welcome-signature">${icon('heart',16)} Cada mulher, uma história. Juntas, um novo capítulo.</span>
        </div>
        <div class="welcome-visual">
          <svg class="welcome-heart" viewBox="0 0 150 140" fill="none" aria-hidden="true"><path d="M143 123C78 145 17 93 17 54c0-37 49-43 60-7 11-36 51-34 51-3 0 29-26 53-57 67" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
          ${groupPicture('welcome-picture')}
          <span class="belonging-note">${icon('heart',18)} Um encontro de histórias.<br><strong>Um mundo de possibilidades.</strong></span>
          <span class="visual-disclosure">Imagem ilustrativa</span>
        </div>
      </div>
    </section>
    <section class="pathways" aria-label="Encontre seu caminho">
      <div class="pathway-wave">${wave}</div>
      <div class="container"><div class="pathways-heading"><span>ENCONTRE SEU CAMINHO</span><span class="pathways-hint">O primeiro passo é seu. O caminho é nosso.</span></div>
      <nav class="pathway-grid" aria-label="Áreas do Mulheres em Ação">${shortcuts.map(([i,t,s,r])=>`<a class="pathway" href="#/${r}"><span class="pathway-icon">${icon(i,31)}</span><strong>${t}</strong><span class="pathway-sub">${s}</span><span class="pathway-arrow" aria-hidden="true">↗</span></a>`).join('')}</nav></div>
    </section>
    <section class="section purpose-section"><div class="container purpose-layout"><div>${eyebrow('MULHERES EM AÇÃO')}<h2>Cada história importa.<br><em>A sua também.</em></h2></div><div><p>Rodas de conversa, formações e experiências que aproximam mulheres. Um projeto para construir vínculos, compartilhar conhecimento e abrir espaço para o cuidado.</p><a class="text-link" href="#/projeto">Conheça nossa essência ${icon('arrow',18)}</a></div></div></section>
    <section class="section courses-section"><div class="container"><div class="section-heading"><div>${eyebrow('FORMAÇÕES')}<h2>Conhecimento que<br><em>amplia horizontes.</em></h2></div><a class="text-link" href="#/formacoes">Explorar as formações ${icon('arrow',18)}</a></div><div class="course-grid">${D.courses.map(courseCard).join('')}</div><p class="section-bottom-note">${icon('info',15)}Consulte programa, modalidade e condições das próximas turmas.</p></div></section>
    <section class="section"><div class="container"><div class="section-heading"><div>${eyebrow('EXPERIÊNCIAS')}<h2>Mais encontros.<br><em>Mais histórias para contar.</em></h2></div><a class="text-link" href="#/experiencias">Conheça as iniciativas ${icon('arrow',18)}</a></div><div class="experience-grid">${D.initiatives.map(initiativeCard).join('')}</div><div class="album-invite"><p><strong>Momentos que merecem ser guardados.</strong>Um espaço para os registros reais do projeto.</p><a class="text-link" href="#/experiencias?aba=albuns">Ver nossos registros ${icon('photo',18)}</a></div></div></section>
    <section class="section team-section"><div class="container"><div class="section-heading"><div>${eyebrow('AS PESSOAS POR TRÁS DO PROJETO')}<h2>Presença que acolhe.<br><em>Conhecimento que aproxima.</em></h2></div><a class="text-link" href="#/profissionais">Conheça os profissionais ${icon('arrow',18)}</a></div>${D.professionals.filter(p=>p.published&&p.founder).map(professionalCard).join('')}</div></section>
    <section class="section shop-section"><div class="container shop-inner"><div>${eyebrow('PRODUTOS')}<h2>Descobertas para<br><em>o seu momento.</em></h2><p class="text-muted">Conheça a área de produtos e consulte os itens disponíveis com a equipe.</p><a class="text-link" href="#/produtos">Explorar os produtos ${icon('arrow',18)}</a></div><div class="shop-types"><a class="shop-type" href="#/produtos?tipo=digital"><span class="shop-icon">${icon('screen',27)}</span><div><h3>Produtos digitais</h3><p>Conteúdos e materiais para conhecer.</p></div></a><a class="shop-type" href="#/produtos?tipo=fisico"><span class="shop-icon">${icon('bag',27)}</span><div><h3>Produtos físicos</h3><p>Consulte os itens, a entrega e a retirada.</p></div></a></div></div></section><div class="section contact-spacing">${contactBand()}</div>`;
  }
  function projectPage() {
    return `<section class="page-intro"><div class="container">${bread([['O projeto']])}${eyebrow('NOSSA ESSÊNCIA')}<h1>Mulheres em Ação.<br><em>Um espaço para pertencer.</em></h1><p>Acolhimento, aprendizado e experiências para compartilhar a vida. Conheça o projeto idealizado por Jaqueline Lemos.</p></div></section><section class="page-section"><div class="container"><div class="purpose-layout project-story"><div class="project-art">${groupPicture()}<small>Imagem ilustrativa da proposta de acolhimento.</small></div><div class="prose"><h2>Juntas, construímos caminhos.</h2><p>O Mulheres em Ação reúne palestras, rodas de conversa, formações e iniciativas de convivência. Cada proposta é uma oportunidade de encontro, troca e aprendizado.</p><p>Jaqueline Lemos, psicanalista e fundadora do projeto, integra a frente profissional e educativa. Conheça as propostas e converse com a equipe sobre como participar.</p><a class="text-link" href="#/profissionais">Conheça quem está por trás ${icon('arrow',18)}</a></div></div><div class="values-grid">${[['heart','Acolhimento','Respeito à história, ao tempo e à singularidade de cada pessoa.'],['book','Conhecimento','Espaço para estudar, fazer perguntas e ampliar perspectivas.'],['people','Conexão','Encontros e experiências que aproximam pessoas.']].map(([i,t,p])=>`<div class="value-card">${icon(i,27)}<h3>${t}</h3><p>${p}</p></div>`).join('')}</div></div></section>${contactBand()}`;
  }
  function professionalsPage() {
    return `<section class="page-intro"><div class="container">${bread([['Profissionais']])}${eyebrow('QUEM FAZ PARTE')}<h1>Pessoas que acolhem.<br><em>Conheça nosso time.</em></h1><p>Conheça os perfis publicados e converse com a equipe sobre as pessoas que conduzem cada formação ou atividade.</p></div></section><section class="page-section"><div class="container professionals-list">${D.professionals.filter(p=>p.published).map(professionalCard).join('')}<div class="team-contact"><div>${icon('people',30)}<h2>Quer conhecer a equipe de uma atividade?</h2><p>A organização informa quem conduz cada proposta e as formas de participação.</p></div>${contactButton('Olá! Gostaria de conhecer os profissionais do Mulheres em Ação e saber quem conduz a atividade que me interessa.','Falar com a equipe')}</div></div></section>`;
  }
  function professionalPage(p) {
    return `<section class="page-intro"><div class="container">${bread([['Profissionais','#/profissionais'],[p.name]])}</div></section><section class="page-section"><div class="container"><div class="professional-profile">${safeURL(p.photo)?`<img src="${safeURL(p.photo)}" alt="${esc(p.photoAlt||p.name)}" width="292" height="318">`:''}<div>${eyebrow(p.role)}<h1>${esc(p.name)}</h1><p class="profile-specialty">${esc(p.specialty)}</p><p>${esc(p.bio)}</p>${contactButton(p.interest,'Falar com a equipe')}<a class="text-link profile-project" href="#/projeto">Conheça o Mulheres em Ação ${icon('arrow',18)}</a></div></div></div></section>`;
  }
  function carePage() {
    return `<section class="page-intro"><div class="container">${bread([['Acolhimento']])}${eyebrow('ESPAÇO PARA A SUA HISTÓRIA')}<h1>Cuidar também é<br><em>encontrar companhia.</em></h1><p>Conheça a proposta de encontros para mães atípicas e fale com a equipe sobre as atividades do projeto.</p></div></section><section class="page-section"><div class="container care-layout">${initiativeCard(D.initiatives[0])}<div class="care-copy"><h2>Uma conversa é<br>um bom começo.</h2><p>Conte qual proposta deseja conhecer. A equipe informa a agenda, quem conduz a atividade e as condições de participação.</p>${contactButton('Olá! Gostaria de conhecer as propostas de acolhimento do Mulheres em Ação.','Conhecer as possibilidades')}<p class="care-note">Não envie informações sensíveis pelo site. A participação em atividades não substitui uma avaliação individual quando necessária.</p></div></div></section>`;
  }

  function coursesPage() {
    return `<section class="page-intro"><div class="container">${bread([['Formações']])}${eyebrow('ESCOLHA SEU CAMINHO')}<h1>Aprender começa<br>com <em>uma boa pergunta.</em></h1><p>Explore as propostas de Psicanálise Clínica e Neurociência. Antes de escolher, conheça o conteúdo e as condições de cada turma.</p></div></section><section class="page-section"><div class="container"><div class="course-grid">${D.courses.map(courseCard).join('')}</div><div class="soft-note" style="margin-top:26px"><strong>Cada área tem sua própria proposta.</strong> Os cursos não são apresentados como equivalentes entre si. Peça a ementa e confirme pré-requisitos, duração, modalidade e certificado com a equipe.</div></div></section>${contactBand()}`;
  }
  function coursePage(c) {
    const facts = [['Modalidade',c.modality||'Consulte a equipe'],['Duração',c.duration||'Consulte o programa'],['Próxima turma',c.dates||'Consulte a agenda'],['Investimento',c.price!=null?money(c.price):'Solicite as condições']];
    return `<section class="page-intro"><div class="container">${bread([['Formações','#/formacoes'],[c.title]])}<div class="detail-top"><div>${eyebrow(c.category)}<h1>${esc(c.title)}</h1><p class="lead">${esc(c.description)}</p><a class="text-link" href="#informacoes-curso" data-scroll="informacoes-curso">Entenda a proposta ${icon('arrow',18)}</a></div><div class="detail-art tone-${esc(c.tone)}">${motif(c.motif)}<span class="art-number" aria-hidden="true">aprender.</span></div></div></div></section><section class="page-section"><div class="container detail-grid"><div class="detail-content" id="informacoes-curso"><h2>Um primeiro olhar<br>sobre o curso.</h2><p>Estes são temas apresentados na divulgação da proposta. A sequência de aulas e a ementa completa devem ser consultadas com a equipe.</p><ul class="topic-list">${c.topics.map(t=>`<li>${icon('check',18)}<span>${esc(t)}</span></li>`).join('')}</ul><h2>Para quem faz sentido?</h2><p>${esc(c.audience)}</p><h2>Antes de decidir.</h2>${faq(c.faq)}<p class="soft-note" style="margin-top:28px">O conteúdo desta página apresenta a proposta do curso. Não representa promessa de resultado, reconhecimento acadêmico ou habilitação profissional.</p></div><aside class="course-sidebar" aria-label="Informações e contato">${eyebrow('VAMOS CONVERSAR')}<h2>Seu próximo passo<br>começa aqui.</h2><p>Receba as informações oficiais e tire suas dúvidas antes de se inscrever.</p><dl class="fact-list">${facts.map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>${contactButton(c.interest,'Quero conhecer a turma')}<p class="side-note">Você será direcionado ao WhatsApp da equipe.</p></aside></div></section>`;
  }
  let productFilter = 'todos';
  function productsPage(filter='todos') {
    productFilter = ['todos','digital','fisico'].includes(filter) ? filter : 'todos';
    return `<section class="page-intro"><div class="container">${bread([['Produtos']])}${eyebrow('DIGITAIS & FÍSICOS')}<h1>Descobertas para<br><em>o seu momento.</em></h1><p>Um catálogo para conhecer os produtos do Mulheres em Ação. Explore por categoria e fale com a equipe.</p></div></section><section class="page-section"><div class="container"><div class="listing-heading"><div class="filters" role="group" aria-label="Filtrar produtos">${[['todos','Todos'],['digital','Digitais'],['fisico','Físicos']].map(([v,l])=>`<button class="filter-btn" data-product-filter="${v}" aria-pressed="${productFilter===v}">${l}</button>`).join('')}</div></div><div id="product-results" aria-live="polite">${productResults()}</div><div class="soft-note" style="margin-top:24px"><strong>Procurando os cursos?</strong> Psicanálise Clínica e Neurociência estão na área de formações. <a class="text-link" href="#/formacoes">Explorar as formações ${icon('arrow',16)}</a></div></div></section>`;
  }
  function productResults() {
    const products = D.products.filter(p=>p.published===true && (productFilter==='todos'||p.type===productFilter));
    if (!products.length) return empty('bag','Nosso catálogo está sendo preparado.','Os produtos serão apresentados aqui com fotos, descrições e condições. Enquanto isso, fale com a equipe para consultar o que está disponível.',contactButton(`Olá! Gostaria de conhecer os produtos ${productFilter==='digital'?'digitais':productFilter==='fisico'?'físicos':'digitais e físicos'} do Mulheres em Ação.`,'Consultar os produtos'),'Nenhuma compra é finalizada automaticamente nesta página.');
    return `<div class="product-grid">${products.map(p=>`<article class="product-card">${safeURL(p.image)?`<img src="${safeURL(p.image)}" alt="${esc(p.imageAlt||p.title)}" loading="lazy" width="500" height="500">`:''}<div class="product-card-body">${eyebrow(p.type==='digital'?'PRODUTO DIGITAL':'PRODUTO FÍSICO')}<h3>${esc(p.title)}</h3><p class="text-muted">${esc(p.summary)}</p><div class="price">${p.price!=null?money(p.price):'Consulte as condições'}</div><a class="text-link" href="#/produtos/${esc(p.slug)}">Conhecer o produto ${icon('arrow',18)}</a></div></article>`).join('')}</div>`;
  }
  function productPage(p) {
    return `<section class="page-intro"><div class="container">${bread([['Produtos','#/produtos'],[p.title]])}<div class="detail-top"><div>${eyebrow(p.type==='digital'?'PRODUTO DIGITAL':'PRODUTO FÍSICO')}<h1>${esc(p.title)}</h1><p class="lead">${esc(p.summary)}</p>${p.price!=null?`<p class="price">${money(p.price)}</p>`:''}</div>${safeURL(p.image)?`<img src="${safeURL(p.image)}" alt="${esc(p.imageAlt||p.title)}" style="width:100%;border-radius:22px" width="500" height="500">`:`<div class="detail-art tone-rose">${icon(p.type==='digital'?'screen':'bag',90)}</div>`}</div><div class="detail-grid"><div class="detail-content"><h2>Conheça os detalhes.</h2><p>${esc(p.description)}</p><h2>${p.type==='digital'?'Como acessar':'Entrega e retirada'}</h2><p>${esc(p.delivery||'Converse com a equipe sobre as condições deste produto antes de solicitar a compra.')}</p></div><aside class="course-sidebar"><h2>Gostou desse produto?</h2><p>Confirme disponibilidade e condições antes da compra.</p>${p.checkoutUrl&&safeURL(p.checkoutUrl)?`<a class="btn btn-primary" href="${safeURL(p.checkoutUrl)}" ${ext}>Ir para o pagamento ${icon('diagonal',17)}</a>`:contactButton(`Olá! Tenho interesse no produto ${p.title}. Gostaria de confirmar disponibilidade, valor e condições de ${p.type==='digital'?'acesso':'entrega ou retirada'}.`,'Consultar este produto')}</aside></div></div></section>`;
  }
  let experienceTab = 'iniciativas';
  function experiencesPage(tab='iniciativas') {
    experienceTab = ['iniciativas','albuns','agenda'].includes(tab)?tab:'iniciativas';
    return `<section class="page-intro"><div class="container">${bread([['Experiências']])}${eyebrow('O PROJETO FORA DAS TELAS')}<h1>Viver junto.<br><em>Guardar na memória.</em></h1><p>Encontros, passeios e iniciativas do Mulheres em Ação. Conheça as propostas, consulte a agenda e acompanhe os registros do projeto.</p></div></section><section class="page-section"><div class="container"><div class="filters" role="group" aria-label="Explorar experiências">${[['iniciativas','Iniciativas'],['albuns','Nossos registros'],['agenda','Próximas atividades']].map(([v,l])=>`<button class="filter-btn" data-experience-tab="${v}" aria-pressed="${experienceTab===v}">${l}</button>`).join('')}</div><div id="experience-results" class="tabs-content" aria-live="polite">${experienceResults()}</div></div></section>${contactBand()}`;
  }
  function experienceResults() {
    if (experienceTab==='iniciativas') return `<div class="experience-grid initiative-list">${D.initiatives.map(initiativeCard).join('')}</div><div class="soft-note"><strong>Encontros têm histórias próprias.</strong> A agenda confirmada e os registros de atividades realizadas ficam em espaços separados, para você encontrar o que procura.</div>`;
    if (experienceTab==='albuns') {
      const albums = D.albums.filter(a=>a.published===true&&a.confirmed===true&&a.authorized===true);
      if (!albums.length) return empty('photo','As nossas histórias ganham um lugar aqui.','Estamos organizando os registros das experiências do projeto. Os álbuns serão publicados com fotos reais e autorizadas.',`<a class="btn btn-outline" href="https://www.instagram.com/mulheres_emacaooficial/" ${ext}>Acompanhe no Instagram ${icon('diagonal',17)}</a>`,'Este espaço não usa imagens ilustrativas como se fossem registros de participantes.');
      return `<div class="experience-grid">${albums.map(a=>`<article class="experience-card">${safeURL(a.cover)?`<img src="${safeURL(a.cover)}" alt="${esc(a.coverAlt||a.title)}" loading="lazy" style="width:100%;aspect-ratio:1.7;object-fit:cover">`:''}<div class="experience-body">${eyebrow('EXPERIÊNCIA REALIZADA')}<h3>${esc(a.title)}</h3><p>${esc(a.dateLabel)} · ${esc(a.location)}</p><a class="text-link" href="#/experiencias/album/${esc(a.slug)}">Ver como foi ${icon('arrow',18)}</a></div></article>`).join('')}</div>`;
    }
    const events = D.upcoming.filter(e=>e.published===true&&e.confirmed===true);
    if (!events.length) return empty('map','Qual será o próximo encontro?','Fale com a equipe para consultar a programação. Novas atividades serão apresentadas aqui quando datas e condições estiverem confirmadas.',contactButton('Olá! Gostaria de saber sobre as próximas atividades do Mulheres em Ação.','Consultar a programação'));
    return `<div class="experience-grid">${events.map(e=>`<article class="experience-card"><div class="experience-body">${eyebrow('PRÓXIMA EXPERIÊNCIA')}<h3>${esc(e.title)}</h3><p>${esc(e.dateLabel)} · ${esc(e.location)}</p><p>${esc(e.description)}</p>${contactButton(`Olá! Gostaria de informações sobre ${e.title}, na data ${e.dateLabel}.`,'Consultar participação')}</div></article>`).join('')}</div>`;
  }
  function initiativePage(item) {
    return `<section class="page-intro"><div class="container">${bread([['Experiências','#/experiencias'],[item.title]])}<div class="detail-top"><div>${eyebrow(item.type)}<h1>${esc(item.title)}</h1><p class="lead">${esc(item.description)}</p></div><div class="detail-art tone-${esc(item.tone)}">${motif(item.motif)}</div></div><div class="detail-grid"><div class="detail-content"><h2>Conheça a proposta.</h2><ul class="topic-list">${item.points.map(t=>`<li>${icon('check',18)}<span>${esc(t)}</span></li>`).join('')}</ul><p>Antes de participar, confirme com a organização a agenda, o local, os valores, as condições e quem conduz a atividade.</p>${item.slug==='maes-atipicas'?'<p class="soft-note">A participação não representa promessa de resultado clínico nem substitui a avaliação individual de um profissional qualificado.</p>':'<p class="soft-note">Artes de divulgação anteriores não confirmam disponibilidade atual nem realização de uma atividade. Consulte a organização para obter informações oficiais.</p>'}</div><aside class="course-sidebar">${eyebrow('MAIS PERTO DO PROJETO')}<h2>Vamos compartilhar<br>esse caminho?</h2><p>A equipe explica como funciona a proposta e informa a disponibilidade.</p>${contactButton(item.interest,'Quero saber mais')}<p class="side-note">Contato inicial pelo WhatsApp comercial.</p></aside></div></div></section>`;
  }
  function albumPage(a) {
    const photos = Array.isArray(a.photos)?a.photos.filter(p=>safeURL(p.src)):[];
    return `<section class="page-intro"><div class="container">${bread([['Experiências','#/experiencias?aba=albuns'],[a.title]])}${eyebrow('EXPERIÊNCIA REALIZADA')}<h1>${esc(a.title)}</h1><p>${esc(a.dateLabel)} · ${esc(a.location)}</p></div></section><section class="page-section"><div class="container"><p class="text-muted narrow">${esc(a.story)}</p><div class="gallery-grid">${photos.map((p,i)=>`<button class="gallery-thumb" data-gallery-album="${esc(a.slug)}" data-gallery-index="${i}" aria-label="Abrir foto ${i+1}: ${esc(p.alt||a.title)}"><img src="${safeURL(p.src)}" alt="${esc(p.alt||a.title)}" loading="lazy" width="600" height="600"></button>`).join('')}</div></div></section>${contactBand()}`;
  }
  const topics = {
    geral: ['Quero conhecer o projeto','Olá! Conheci o site do Mulheres em Ação e gostaria de saber mais sobre o projeto.'],
    psicanalise:['Curso de Psicanálise Clínica',D.courses[0].interest],
    neuro:['Curso de Neurociência',D.courses[1].interest],
    produtos:['Produtos digitais e físicos','Olá! Gostaria de conhecer os produtos digitais e físicos e consultar as condições.'],
    maes:['Grupo para mães atípicas',D.initiatives[0].interest],
    experiencias:['Passeios e experiências',D.initiatives[1].interest]
  };
  function contactPage() {
    return `<section class="page-intro"><div class="container">${bread([['Contato']])}${eyebrow('A GENTE COMEÇA PELA CONVERSA')}<h1>O que faz sentido<br><em>para você agora?</em></h1></div></section><section class="page-section"><div class="container contact-layout"><div><p class="text-muted">Escolha o assunto e fale com a equipe pelo WhatsApp. Assim, sua conversa já começa com o interesse certo.</p><div class="contact-options"><a class="contact-option" href="https://wa.me/5521981221802" ${ext}>${icon('chat',26)}<div><strong>WhatsApp</strong><span>(21) 98122-1802</span></div></a><a class="contact-option" href="https://www.instagram.com/psicanalista_jaquelinelemos/" ${ext}>${icon('instagram',26)}<div><strong>Jaqueline Lemos</strong><span>@psicanalista_jaquelinelemos</span></div></a><a class="contact-option" href="https://www.instagram.com/mulheres_emacaooficial/" ${ext}>${icon('instagram',26)}<div><strong>Mulheres em Ação</strong><span>@mulheres_emacaooficial</span></div></a></div></div><div class="contact-card"><div class="field"><label for="contact-topic">Sobre o que você quer conversar?</label><select id="contact-topic">${Object.entries(topics).map(([v,[l]])=>`<option value="${v}">${esc(l)}</option>`).join('')}</select></div><div class="field"><label for="contact-message">Algo que queira acrescentar? <span class="text-muted">(opcional)</span></label><textarea id="contact-message" maxlength="700" placeholder="Por exemplo: gostaria de conhecer os horários das aulas."></textarea><small>Evite incluir informações de saúde ou outros dados sensíveis aqui.</small></div><a id="contact-send" class="btn btn-primary" href="${wa(topics.geral[1])}" ${ext}>Continuar no WhatsApp ${icon('diagonal',17)}</a><p class="privacy-note">A mensagem será aberta no WhatsApp para você revisar e enviar. Este site não envia a mensagem sozinho nem armazena o texto digitado.</p></div></div></section>`;
  }
  function privacyPage() {
    return `<section class="page-intro"><div class="container narrow">${bread([['Sobre seus dados']])}${eyebrow('TRANSPARÊNCIA')}<h1>Uma conversa<br><em>com clareza.</em></h1></div></section><section class="page-section"><div class="container narrow prose"><h2>Como esta versão funciona</h2><p>Esta versão de apresentação não possui cadastro, login, checkout próprio ou formulário que envie dados para um servidor. Também não inclui ferramentas de publicidade, rastreamento analítico ou cookies de marketing.</p><h2>Contato pelo WhatsApp</h2><p>O assunto e o texto opcional da página de contato são usados apenas para montar o link do WhatsApp no seu navegador. Eles não são gravados pelo site. Ao continuar, você sai deste ambiente e passa a usar o serviço externo. A mensagem ainda precisa ser enviada por você.</p><h2>Links para outras plataformas</h2><p>Os botões de Instagram e WhatsApp levam a serviços externos, que possuem suas próprias regras de uso e tratamento de dados. Não inclua informações sensíveis em campos abertos sem necessidade.</p><h2>Imagem de apresentação</h2><p>A cena de mulheres abraçadas na página inicial é uma imagem ilustrativa gerada por inteligência artificial, usada como representação visual de acolhimento. Ela não é um registro de participantes ou de uma atividade realizada pelo projeto.</p><h2>Fotos e registros</h2><p>O espaço de álbuns é destinado a imagens autorizadas de atividades confirmadas. Para tratar de algum registro ou solicitar esclarecimentos, entre em contato com a equipe.</p><h2>Novos recursos</h2><p>Se o site passar a oferecer pagamentos, cadastros, análise de audiência ou outros recursos de coleta, esta página precisará ser atualizada antes da ativação dessas funcionalidades. A hospedagem também deverá informar suas práticas de registro técnico.</p>${contactButton('Olá! Gostaria de falar sobre privacidade ou uso de imagem no site.','Falar com a equipe')}</div></section>`;
  }
  function notFound() {return `<section class="section"><div class="container">${empty('map','Vamos encontrar outro caminho?','Essa página não está disponível. Você pode voltar ao início e explorar os cursos, produtos e experiências.',`<a class="btn btn-primary" href="#/">Voltar ao início ${icon('arrow',17)}</a>`)}</div></section>`;}
  const navItems = [['','home','Início'],['formacoes','cap','Formações'],['experiencias','sun','Vivências'],['profissionais','people','Time'],['contato','chat','Contato']];
  document.querySelector('.mobile-nav').innerHTML = navItems.map(([p,i,l])=>`<a href="#/${p}" data-nav="${p}">${icon(i,21)}<span>${l}</span></a>`).join('');
  function render(isInitial=false) {
    let raw=(location.hash||'#/').slice(1); if(!raw.startsWith('/'))raw='/';
    const [path,query=''] = raw.split('?');
    const parts=path.split('/').filter(Boolean), params=new URLSearchParams(query);
    let html,title='Mulheres em Ação · Acolhimento, formações e experiências';
    let [section,slug,extra]=parts;
    if(section==='cursos')section='formacoes';
    if(section==='sobre'){section='profissionais';slug='jaqueline-lemos';}
    document.body.classList.toggle('is-home',!section);
    if(!section) html=home();
    else if(section==='formacoes'&&!slug){html=coursesPage();title='Formações · Mulheres em Ação';}
    else if(section==='formacoes'&&slug){const c=D.courses.find(x=>x.slug===slug);html=c?coursePage(c):notFound();title=c?`${c.title} · Mulheres em Ação`:'Página não encontrada';}
    else if(section==='produtos'&&!slug){html=productsPage(params.get('tipo'));title='Produtos · Mulheres em Ação';}
    else if(section==='produtos'&&slug){const p=D.products.find(x=>x.slug===slug&&x.published===true);html=p?productPage(p):notFound();title=p?`${p.title} · Mulheres em Ação`:'Produto não disponível';}
    else if(section==='experiencias'&&!slug){html=experiencesPage(params.get('aba'));title='Experiências · Mulheres em Ação';}
    else if(section==='experiencias'&&slug==='album'&&extra){const a=D.albums.find(x=>x.slug===extra&&x.published===true&&x.confirmed===true&&x.authorized===true);html=a?albumPage(a):notFound();title=a?`${a.title} · Mulheres em Ação`:'Álbum não disponível';}
    else if(section==='experiencias'&&slug){const a=D.initiatives.find(x=>x.slug===slug);html=a?initiativePage(a):notFound();title=a?`${a.title} · Mulheres em Ação`:'Página não encontrada';}
    else if(section==='projeto'){html=projectPage();title='O projeto · Mulheres em Ação';}
    else if(section==='profissionais'&&!slug){html=professionalsPage();title='Profissionais · Mulheres em Ação';}
    else if(section==='profissionais'&&slug){const p=D.professionals.find(x=>x.slug===slug&&x.published);html=p?professionalPage(p):notFound();title=p?`${p.name} · Mulheres em Ação`:'Profissional não disponível';}
    else if(section==='acolhimento'){html=carePage();title='Acolhimento · Mulheres em Ação';}
    else if(section==='contato'){html=contactPage();title='Contato · Mulheres em Ação';}
    else if(section==='privacidade'){html=privacyPage();title='Sobre seus dados · Mulheres em Ação';}
    else html=notFound();
    main.innerHTML=html; main.classList.remove('fade-in'); void main.offsetWidth; main.classList.add('fade-in');
    document.title=title;
    document.querySelectorAll('[data-nav]').forEach(el=>{if(el.dataset.nav===(section||''))el.setAttribute('aria-current','page');else el.removeAttribute('aria-current');});
    document.querySelectorAll('dialog[open]').forEach(d=>d.close());
    if(!isInitial){window.scrollTo({top:0,behavior:'instant'});main.focus({preventScroll:true});}
  }
  document.addEventListener('click',event=>{
    const button=event.target.closest('button,a'); if(!button)return;
    if(button.hasAttribute('data-menu-open')){document.querySelector('#menu-dialog').showModal();document.body.classList.add('modal-open');}
    if(button.hasAttribute('data-dialog-close'))button.closest('dialog')?.close();
    if(button.dataset.productFilter){productFilter=button.dataset.productFilter;document.querySelectorAll('[data-product-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));document.querySelector('#product-results').innerHTML=productResults();}
    if(button.dataset.experienceTab){experienceTab=button.dataset.experienceTab;document.querySelectorAll('[data-experience-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));document.querySelector('#experience-results').innerHTML=experienceResults();}
    if(button.dataset.scroll){event.preventDefault();const el=document.getElementById(button.dataset.scroll);if(el){el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});el.setAttribute('tabindex','-1');el.focus({preventScroll:true});}}
    if(button.closest('#menu-dialog')&&button.tagName==='A')document.querySelector('#menu-dialog').close();
    if(button.dataset.galleryAlbum)openGallery(button.dataset.galleryAlbum,Number(button.dataset.galleryIndex));
    if(button.hasAttribute('data-gallery-prev'))shiftGallery(-1);
    if(button.hasAttribute('data-gallery-next'))shiftGallery(1);
  });
  function updateContact(){const s=document.querySelector('#contact-topic'),text=document.querySelector('#contact-message'),link=document.querySelector('#contact-send');if(!s||!text||!link)return;const base=topics[s.value]?.[1]||topics.geral[1];link.href=wa(base+(text.value.trim()?`\n\n${text.value.trim()}`:''));}
  document.addEventListener('change',e=>{if(e.target.id==='contact-topic')updateContact();});
  document.addEventListener('input',e=>{if(e.target.id==='contact-message')updateContact();});
  const dialogs=document.querySelectorAll('dialog');dialogs.forEach(d=>{d.addEventListener('close',()=>{if(!document.querySelector('dialog[open]'))document.body.classList.remove('modal-open');});d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}});});
  let gallery={photos:[],index:0,title:''};
  function openGallery(slug,index){const album=D.albums.find(a=>a.slug===slug&&a.published===true&&a.confirmed===true&&a.authorized===true);if(!album)return;gallery={photos:(album.photos||[]).filter(p=>safeURL(p.src)),index,title:album.title};if(!gallery.photos.length)return;updateGallery();document.querySelector('#gallery-dialog').showModal();document.body.classList.add('modal-open');}
  function shiftGallery(change){gallery.index=(gallery.index+change+gallery.photos.length)%gallery.photos.length;updateGallery();}
  function updateGallery(){const p=gallery.photos[gallery.index];if(!p)return;const img=document.querySelector('#gallery-image');img.src=p.src;img.alt=p.alt||gallery.title;document.querySelector('#gallery-title').textContent=gallery.title;document.querySelector('#gallery-count').textContent=`${gallery.index+1} / ${gallery.photos.length}`;document.querySelector('#gallery-caption').textContent=p.caption||'';document.querySelectorAll('[data-gallery-prev],[data-gallery-next]').forEach(b=>b.disabled=gallery.photos.length<2);}
  document.addEventListener('keydown',e=>{if(document.querySelector('#gallery-dialog').open){if(e.key==='ArrowLeft')shiftGallery(-1);if(e.key==='ArrowRight')shiftGallery(1);}});
  window.addEventListener('hashchange',()=>render());
  render(true);
})();
