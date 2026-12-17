# Atualizar o conteúdo

Abra `site-data.js`. Ele contém um objeto `window.SITE_DATA`. Mantenha a sintaxe JavaScript e execute `npm run check` depois de editar.

## Cursos

Os objetos de `courses` já contêm os dois cursos confirmados como ofertas da Jaqueline. Edite resumo, tópicos, público, perguntas e mensagem de interesse com informações aprovadas. Os tópicos atuais vêm do anúncio, não de uma ementa completa.

`modality`, `duration` e `dates` aceitam textos. `null` mostra uma orientação de consulta. O campo `price` aceita um valor numérico confirmado, mas o componente atual não modela mensalidade versus valor total: para anunciar parcelas, atualize também o modelo e os rótulos explicitando total, quantidade, taxas e regras. Não inserir as mensalidades promocionais como se fossem preços totais.

A certificação precisa ser esclarecida no conteúdo e FAQ. A existência de um campo `certificate` não valida credencial ou reconhecimento.

## Produto físico ou digital

Adicione um objeto a `products`. O exemplo abaixo permanece oculto por padrão; substitua todos os marcadores por informações reais antes de publicar:

```js
{
  slug: 'slug-do-produto',
  title: 'NOME REAL DO PRODUTO',
  type: 'fisico', // 'fisico' ou 'digital'
  published: false,
  summary: 'RESUMO APROVADO',
  description: 'DESCRIÇÃO COMPLETA APROVADA',
  image: 'assets/foto-real-do-produto.webp',
  imageAlt: 'DESCRIÇÃO DA FOTO REAL',
  price: null, // número apenas após confirmação; null = consultar
  delivery: 'CONDIÇÕES DE ENTREGA, RETIRADA OU ACESSO',
  checkoutUrl: null // URL HTTPS apenas se um checkout real estiver configurado
}
```

Coloque as imagens reais em `assets/`. Não use estoque, preços ou imagens fictícios para preencher o catálogo. Sem `checkoutUrl`, a ação é consulta pelo WhatsApp. `checkoutUrl` não implementa pagamento: apenas encaminha a uma página já existente.

## Álbum de experiência realizada

Adicione em `albums`, preenchendo dados reais:

```js
{
  slug: 'slug-da-experiencia',
  title: 'NOME REAL DA EXPERIÊNCIA',
  published: false,
  confirmed: false,
  authorized: false,
  dateLabel: 'DATA REAL CONFIRMADA',
  location: 'LOCAL REAL',
  cover: 'assets/foto-real-de-capa.webp',
  coverAlt: 'DESCRIÇÃO DA FOTO',
  story: 'RELATO REAL, APROVADO PELA ORGANIZAÇÃO',
  photos: [
    {src: 'assets/foto-real-01.webp', alt: 'DESCRIÇÃO', caption: 'LEGENDA APROVADA'}
  ]
}
```

O álbum aparece somente quando `published`, `confirmed` e `authorized` forem `true`. Essas marcações são um controle editorial, NÃO um mecanismo jurídico de consentimento ou uma área privada protegida. Conserve os registros de autorização em ambiente adequado. Arquivos colocados no diretório público podem ser acessados por URL mesmo sem aparecer na página.

Não classifique a arte do passeio de Campos do Jordão como prova de que a atividade aconteceu. Confirme realização, ano, data e direito de uso das imagens. Não publique fotos ou relatos sensíveis de atendimentos.

## Agenda futura

Adicione em `upcoming` somente após confirmação:

```js
{
  slug: 'slug-da-atividade',
  title: 'TÍTULO REAL',
  published: false,
  confirmed: false,
  dateLabel: 'DATA E HORÁRIO CONFIRMADOS',
  location: 'ENDEREÇO CONFIRMADO',
  description: 'CONDIÇÕES OFICIAIS DA ATIVIDADE'
}
```

O modelo não transfere automaticamente eventos vencidos para os álbuns. Revise a agenda e remova atividades encerradas manualmente. Realização precisa de confirmação antes de aparecer como experiência passada.

## Retrato e marca

`assets/jaqueline.webp` é um recorte da arte enviada. Substitua por fotografia original aprovada preservando o nome, ou atualize os caminhos em `app.js`. O selo `assets/marca.webp` é um recorte da marca fornecida, não uma nova identidade.

A cópia autocontida `Site_Jaqueline.html` não atualiza sozinha ao editar esses arquivos. A pasta do projeto é a fonte de verdade para desenvolvimento.

## Atualização v2: profissionais e nova marca

O foco institucional passou a ser Mulheres em Ação. A entrada `professionals` aceita objetos com `slug`, `name`, `role`, `specialty`, `founder`, `published`, `photo`, `photoAlt`, `summary`, `bio` e `interest`. Só cadastre pessoas reais com autorização e informações verificadas. `published: false` oculta o perfil. `founder: true` dá destaque na seção institucional da página inicial, sem colocar a pessoa na hero.

A navegação usa “Formações”, com rota `#/formacoes`. O modelo de dados conserva o nome `courses` para compatibilidade. Os arrays `products`, `albums` e `upcoming` mantêm as regras de validação anteriores.

A hero não recebe imagens dos álbuns automaticamente. Os arquivos `assets/comunidade-desktop.webp` e `assets/comunidade-mobile.webp` são ilustrações e nunca devem ser incluídos como registros reais.
