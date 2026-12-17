/* Conteúdo editorial. Edite dados, não a estrutura das páginas.
 * Valores e datas ainda não validados não são publicados.
 * Todos os campos de texto são escapados antes de entrar no HTML.
 * Veja docs/CONTEUDO.md para cadastrar produtos e álbuns reais.
 */
window.SITE_DATA = {
  brand: {name: 'Mulheres em Ação', founder: 'Jaqueline Lemos', whatsapp: '5521981221802'},
  // Add only authorized real professionals. The founder role was provided by the client;
  // additional titles, registration numbers and qualifications must be verified.
  professionals: [
    {slug: 'jaqueline-lemos', name: 'Jaqueline Lemos', role: 'Fundadora', specialty: 'Psicanalista', founder: true, published: true,
     photo: 'assets/jaqueline.webp', photoAlt: 'Retrato fornecido na divulgação de Jaqueline Lemos',
     summary: 'À frente do Mulheres em Ação, Jaqueline reúne propostas de estudo, acolhimento e convivência.',
     bio: 'Jaqueline Lemos é psicanalista e fundadora do Mulheres em Ação. Seu trabalho no projeto reúne propostas de estudo, encontros e iniciativas que aproximam pessoas. Conheça as atividades e converse com a equipe sobre as formações e as possibilidades de participação.',
     interest: 'Olá! Conheci o perfil de Jaqueline Lemos no site do Mulheres em Ação. Gostaria de saber mais sobre seu trabalho e as atividades do projeto.'}
  ],
  courses: [
    {
      slug: 'psicanalise-clinica', title: 'Psicanálise Clínica', category: 'ESCUTA & CONHECIMENTO',
      tone: 'rose', motif: 'listening',
      summary: 'Um convite a estudar o inconsciente, a escuta e as questões humanas.',
      description: 'Conheça a proposta do curso de Psicanálise Clínica e converse com a equipe sobre o programa, a organização das aulas e as próximas turmas.',
      topics: ['O inconsciente e suas influências', 'Escuta e pensamento analítico', 'Emoções, comportamentos e escolhas'],
      audience: 'Para quem deseja conhecer a proposta de estudo da psicanálise. Os requisitos de participação e o escopo da formação devem ser consultados com a equipe.',
      interest: 'Olá! Conheci o curso de Psicanálise Clínica pelo site. Gostaria de receber o programa, a modalidade, a duração e as condições das próximas turmas.',
      price: null, dates: null, modality: null, duration: null, certificate: null,
      faq: [
        ['Como são as aulas?', 'A modalidade, os horários e a duração da turma devem ser confirmados com a equipe. Peça essas informações antes da inscrição.'],
        ['Qual é o investimento?', 'Solicite as condições atuais, o número de mensalidades, o valor total e eventuais taxas. Os preços promocionais das artes anteriores precisam de confirmação.'],
        ['Como funciona o certificado?', 'Consulte a instituição emissora, os critérios de conclusão e o alcance do certificado. Não presuma equivalência a graduação ou habilitação profissional.']
      ]
    },
    {
      slug: 'neurociencia', title: 'Neurociência', category: 'CÉREBRO & APRENDIZAGEM',
      tone: 'green', motif: 'neuro',
      summary: 'Amplie seu olhar sobre o cérebro, suas funções e o conhecimento da mente.',
      description: 'Explore a proposta do curso de Neurociência e entenda quais conteúdos serão estudados. A equipe pode orientar sobre público, requisitos e organização da turma.',
      topics: ['O cérebro e suas funções', 'Conhecimento para o desenvolvimento pessoal', 'Possibilidades e limites de aplicação do estudo'],
      audience: 'Para pessoas interessadas em conhecer o programa de estudos da neurociência. Confirme os pré-requisitos e a adequação do curso ao seu objetivo.',
      interest: 'Olá! Conheci o curso de Neurociência pelo site. Gostaria de receber o programa, os pré-requisitos, a modalidade, a duração e as condições das próximas turmas.',
      price: null, dates: null, modality: null, duration: null, certificate: null,
      faq: [
        ['Preciso ter uma formação anterior?', 'A equipe deve confirmar os requisitos e o público previsto para a turma. Conte qual é seu objetivo para receber a orientação adequada.'],
        ['O curso é on-line ou presencial?', 'A modalidade ainda precisa ser confirmada. Converse com a equipe para conhecer o formato e a organização das aulas.'],
        ['O curso autoriza atendimento clínico?', 'Não presuma habilitação clínica a partir de um curso de neurociência. Consulte a natureza da formação, o certificado e os limites de aplicação.']
      ]
    }
  ],
  initiatives: [
    { slug: 'maes-atipicas', title: 'Um espaço para quem cuida', type: 'ENCONTROS · MÃES ATÍPICAS', motif: 'care', tone: 'rose',
      summary: 'Acolhimento, troca de experiências e tempo para olhar para si.',
      description: 'A proposta reúne mães atípicas em quatro encontros presenciais, com espaço para acolhimento e troca de experiências. Datas, endereço, valor e disponibilidade são informados pela equipe.',
      points: ['Quatro encontros presenciais', 'Troca de experiências entre mães', 'Cuidado e autoconhecimento'],
      interest: 'Olá! Vi a proposta dos quatro encontros para mães atípicas. Gostaria de saber as datas, o local, o valor e como participar.' },
    { slug: 'passeios-e-convivencia', title: 'Novos lugares. Novas conexões.', type: 'PASSEIOS · CONVIVÊNCIA', motif: 'journey', tone: 'sand',
      summary: 'Experiências coletivas para conhecer lugares e compartilhar momentos.',
      description: 'O Mulheres em Ação também divulga passeios e experiências de convivência. Fale com a equipe sobre a programação disponível. Os álbuns serão publicados com registros reais autorizados e a confirmação de realização de cada atividade.',
      points: ['Experiências de convivência', 'Programação informada pela organização', 'Registros reais, com autorização'],
      interest: 'Olá! Conheci os passeios do Mulheres em Ação pelo site. Gostaria de saber quais experiências estão confirmadas e qual é o contato responsável pelas inscrições.' }
  ],
  // Preencher somente com itens reais. published:false nunca aparece no catálogo.
  products: [],
  // Publicar apenas eventos realizados e fotografias autorizadas.
  albums: [],
  // Manter vazio até que datas, condições e disponibilidade sejam validadas.
  upcoming: []
};
