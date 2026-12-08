export const SITE = {
  name: 'Sophia',
  monthsCelebrated: 9,
  // Atualize com a data e o horário reais. O fuso horário evita diferenças no contador.
  relationshipStart: '2026-03-08T00:00:00-03:00',
  // Coloque o arquivo em public/music/ e informe o caminho correspondente.
  musicSrc: '/music/bestpart.mp3',
  letter: `Minha Sophia,

Se eu pudesse voltar no tempo e escolher novamente cada caminho que me trouxe até você, escolheria tudo outra vez.

Nesses nove meses, você se tornou uma parte muito especial da minha vida. São os pequenos momentos, os sorrisos, os abraços, as conversas e até as coisas mais simples que fazem tudo valer a pena.

Talvez eu nunca consiga encontrar palavras suficientes para explicar o quanto você significa para mim, mas quero que saiba de uma coisa: sou muito feliz por ter você ao meu lado.

Obrigado por esses nove meses de amor, carinho e histórias que estamos construindo juntos.

E se depender de mim, ainda teremos milhares de capítulos pela frente.

Eu amo você, Sophia.`,
}

export type Photo = {
  src: string
  caption: string
  date: string
}

// A galeria tem 11 espaços para retratos da Sophia. Adicione os arquivos em public/photos/.
export const PHOTOS: Photo[] = [
  { src: '/photos/foto1.jpg', caption: 'O sorriso que ilumina tudo', date: 'Retrato 01' },
  { src: '/photos/foto2.jpg', caption: 'Sophia, do jeitinho que ela é', date: 'Retrato 02' },
  { src: '/photos/foto3.jpg', caption: 'Toda a beleza nos pequenos detalhes', date: 'Retrato 03' },
  { src: '/photos/foto4.jpg', caption: 'Esse brilho é só seu', date: 'Retrato 04' },
  { src: '/photos/foto5.jpg', caption: 'Um instante só dela', date: 'Retrato 05' },
  { src: '/photos/foto6.jpg', caption: 'O encanto de ser Sophia', date: 'Retrato 06' },
  { src: '/photos/foto7.jpg', caption: 'Naturalmente linda', date: 'Retrato 07' },
  { src: '/photos/foto8.jpg', caption: 'Uma expressão que diz tudo', date: 'Retrato 08' },
  { src: '/photos/foto9.jpg', caption: 'Leveza em forma de sorriso', date: 'Retrato 09' },
  { src: '/photos/foto10.jpg', caption: 'Ela, em toda a sua luz', date: 'Retrato 10' },
  { src: '/photos/foto11.jpg', caption: 'Simplesmente Sophia', date: 'Retrato 11' },
]

export type Memory = {
  date: string
  title: string
  description: string
  photo?: string
}

// Personalize as datas, os textos e as fotografias de cada capítulo.
export const MEMORIES: Memory[] = [
  {
    date: 'O começo de tudo',
    title: 'O dia em que nos conhecemos',
    description: 'Foi ali, sem eu saber, que começava uma das histórias mais bonitas da minha vida.',
  },
  {
    date: 'Nosso primeiro encontro',
    title: 'Ainda não aconteceu',
    description: 'Eu espero tanto por esse momento.',
  },
  {
    date: 'O dia que tanto espero',
    title: 'Nosso primeiro beijo',
    description: 'Sera que vai acontecer? como seria?.',
  },
  {
    date: 'Nove meses de nós',
    title: 'E tantos capítulos pela frente',
    description: 'Cada risada, conversa e cada te amo virou mais um motivo para agradecer por você.',
  },
]
