const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '2mb' }));
app.use(express.static(path.join(__dirname, 'public')));

// Endpoint de healthcheck para o Render (mantém monitoramento simples)
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', unlimited: true, plan: 'Render Free Compatible' });
});

// Banco de ganchos, estruturas e templates sem limite de uso
const NICHOS = {
  curiosidades: {
    nome: 'Curiosidades & Fatos Ocultos',
    ganchos: [
      'Você provavelmente viveu isso a vida inteira sem saber o real motivo...',
      'O que ninguém te contou sobre {tema} muda completamente a história.',
      'Se você visse isso há 20 anos, não acreditaria em {tema}.'
    ],
    fatos: [
      'Estudos e registros históricos mostram que {tema} surgiu de um detalhe inesperado.',
      'A maioria das pessoas confunde a causa com o efeito quando o assunto é {tema}.',
      'Um dado curioso sobre {tema} é que pequenos ajustes mudam o resultado final.'
    ],
    ctas: [
      'Salva esse vídeo e manda para alguém que precisa saber disso hoje.',
      'Comenta "PARTE 2" se você quer mais detalhes sobre {tema}.',
      'Segue o perfil para não perder a próxima série.'
    ],
    paleta: ['#0f172a', '#1e293b', '#38bdf8']
  },
  historia: {
    nome: 'História & Mistérios',
    ganchos: [
      'Um único erro em {tema} mudou o rumo de tudo.',
      'Pouca gente conhece o lado sombrio por trás de {tema}.',
      'O documento sobre {tema} ficou escondido por décadas até vir à tona.'
    ],
    fatos: [
      'Naquela época, as decisões sobre {tema} eram tomadas sob pressão extrema.',
      'Cada detalhe registrado sobre {tema} revela um conflito de interesses.',
      'O desfecho de {tema} surpreendeu até quem acompanhava de perto.'
    ],
    ctas: [
      'Qual lado você acha que estava certo? Comenta aí.',
      'Segue para acompanhar os próximos episódios de história.'
    ],
    paleta: ['#18181b', '#27272a', '#f59e0b']
  },
  motivacao: {
    nome: 'Mentalidade & Disciplina',
    ganchos: [
      'A verdade desconfortável sobre {tema} que ninguém fala em voz alta.',
      'Se você quer mudar de nível em {tema}, pare de fazer isso agora.',
      'O jogo de {tema} muda no dia em que você assume o controle.'
    ],
    fatos: [
      'Constância diária vence picos de motivação quando o assunto é {tema}.',
      'Quem domina {tema} foca no processo antes de cobrar o resultado.',
      'Pequenos hábitos repetidos constroem a vantagem real em {tema}.'
    ],
    ctas: [
      'Marca o seu fechamento que precisa ler isso hoje.',
      'Salva esse lembrete para os dias difíceis.'
    ],
    paleta: ['#111827', '#1f2937', '#10b981']
  },
  financas: {
    nome: 'Finanças & Negócios',
    ganchos: [
      'O erro silencioso em {tema} que faz muita gente perder dinheiro.',
      'Como funciona na prática a lógica por trás de {tema}.',
      'Antes de investir tempo ou grana em {tema}, veja este detalhe.'
    ],
    fatos: [
      'Margem, caixa e previsibilidade definem a saúde de {tema}.',
      'Evitar armadilhas comuns em {tema} já coloca você à frente da média.',
      'Testar pequeno e escalar o que dá retorno é a base de {tema}.'
    ],
    ctas: [
      'Salva para revisar antes da sua próxima decisão.',
      'Comenta se você já passou por isso ou quer ver mais sobre o tema.'
    ],
    paleta: ['#09090b', '#18181b', '#a855f7']
  }
};

function gerarRoteiro({ nichoKey, tema, duracaoSeg, estilo }) {
  const nicho = NICHOS[nichoKey] || NICHOS.curiosidades;
  const topico = (tema && tema.trim()) ? tema.trim() : nicho.nome;
  const numCenas = Math.max(3, Math.min(8, Math.round((Number(duracaoSeg) || 35) / 7)));
  const tempoPorCena = Math.max(4, Math.round((Number(duracaoSeg) || 35) / numCenas));

  const ganchoBase = nicho.ganchos[Math.floor(Math.random() * nicho.ganchos.length)].replace(/\{tema\}/g, topico);
  const ctaBase = nicho.ctas[Math.floor(Math.random() * nicho.ctas.length)].replace(/\{tema\}/g, topico);

  const cenas = [];
  for (let i = 0; i < numCenas; i++) {
    let texto = '';
    let legendaCurta = '';
    if (i === 0) {
      texto = ganchoBase;
      legendaCurta = topico.toUpperCase();
    } else if (i === numCenas - 1) {
      texto = ctaBase;
      legendaCurta = 'SALVA & SEGUE';
    } else {
      const fatoTemplate = nicho.fatos[(i - 1) % nicho.fatos.length];
      texto = fatoTemplate.replace(/\{tema\}/g, topico) + (estilo === 'direto' ? ' Vá direto ao ponto.' : '');
      legendaCurta = `PONTO ${i} • ${topico}`;
    }

    cenas.push({
      numero: i + 1,
      duracao: tempoPorCena,
      narracao: texto,
      legendaTela: legendaCurta,
      promptVisual: `Vertical 9:16 dynamic background for ${nicho.nome}, topic: ${topico}, scene ${i + 1}, dramatic lighting, high contrast, clean composition`
    });
  }

  const roteiroCompleto = cenas.map(c => c.narracao).join(' ');
  const hashtags = ['#shorts', '#reels', '#tiktok', `#${nichoKey}`, '#viral', '#conteudo'];

  return {
    nicho: nicho.nome,
    tema: topico,
    estilo: estilo || 'dinamico',
    duracaoTotal: cenas.reduce((acc, c) => acc + c.duracao, 0),
    paleta: nicho.paleta,
    tituloSugerido: `${topico} — O que ninguém te explica (${nicho.nome})`,
    descricaoSugerida: `${roteiroCompleto}\n\n${hashtags.join(' ')}`,
    cenas
  };
}

app.post('/api/gerar-roteiro', (req, res) => {
  const resultado = gerarRoteiro(req.body || {});
  res.json({ ok: true, data: resultado });
});

app.post('/api/gerar-serie', (req, res) => {
  const { quantidade = 5, nichoKey = 'curiosidades', temaBase = 'fatos rápidos', duracaoSeg = 30, estilo = 'dinamico' } = req.body || {};
  const qtd = Math.max(1, Math.min(20, Number(quantidade) || 5));
  const serie = [];
  for (let i = 1; i <= qtd; i++) {
    const temaEp = `${temaBase} — Episódio ${i}`;
    serie.push({
      episodio: i,
      ...gerarRoteiro({ nichoKey, tema: temaEp, duracaoSeg, estilo })
    });
  }
  res.json({ ok: true, total: serie.length, serie });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`AutoShortz Free Studio rodando na porta ${PORT}`);
});
