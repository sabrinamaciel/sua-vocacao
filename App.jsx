import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Progress } from '@/components/ui/progress.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Star, Zap, Users, Brain, Target, Trophy } from 'lucide-react'
import './App.css'

const perguntas = [
  // Informática (TI)
  {
    id: 1,
    categoria: 'informatica',
    texto: "Quando um personagem de anime usa um supercomputador para desvendar um mistério, eu me sinto animado(a) para entender como ele funciona e até tentar criar algo parecido.",
    inteligencia: "lógico-matemática"
  },
  {
    id: 2,
    categoria: 'informatica',
    texto: "Se um robô gigante quebrou, eu preferiria tentar descobrir qual peça está com defeito e consertá-la, em vez de pedir para outra pessoa fazer.",
    inteligencia: "espacial"
  },
  {
    id: 3,
    categoria: 'informatica',
    texto: "Gosto de montar e desmontar coisas para ver como elas são por dentro, como se estivesse explorando um novo mundo em um jogo de RPG.",
    inteligencia: "corporal-cinestésica"
  },
  {
    id: 4,
    categoria: 'informatica',
    texto: "Passar horas tentando resolver um quebra-cabeça lógico ou um enigma complexo, como os de Death Note, me parece uma atividade divertida e desafiadora.",
    inteligencia: "lógico-matemática"
  },
  {
    id: 5,
    categoria: 'informatica',
    texto: "Quando vejo um aplicativo ou jogo novo, penso em como ele foi programado e nas etapas para fazê-lo funcionar.",
    inteligencia: "lógico-matemática"
  },
  {
    id: 6,
    categoria: 'informatica',
    texto: "Eu me divirto criando minhas próprias histórias ou mundos digitais, mesmo que seja apenas na minha imaginação ou em um editor de texto simples.",
    inteligencia: "linguística"
  },
  {
    id: 7,
    categoria: 'informatica',
    texto: "A ideia de proteger um sistema de ataques de hackers, como em Sword Art Online, me parece uma missão emocionante e importante.",
    inteligencia: "lógico-matemática"
  },
  {
    id: 8,
    categoria: 'informatica',
    texto: "Tenho facilidade em entender instruções complexas ou manuais técnicos, como se estivesse lendo um guia para dominar um novo poder de anime.",
    inteligencia: "linguística"
  },
  {
    id: 9,
    categoria: 'informatica',
    texto: "Gosto de organizar arquivos e pastas no computador de forma lógica, como se estivesse catalogando itens em um inventário de jogo.",
    inteligencia: "espacial"
  },
  {
    id: 10,
    categoria: 'informatica',
    texto: "A ideia de criar um site ou um blog sobre meus animes favoritos me empolga, e eu gostaria de aprender a fazer isso sozinho(a).",
    inteligencia: "linguística"
  },
  
  // Administração (ADM)
  {
    id: 11,
    categoria: 'administracao',
    texto: "Se eu fosse o(a) líder de um grupo de aventureiros em um anime, eu me preocuparia em organizar as tarefas, os recursos e o plano de batalha para garantir o sucesso da missão.",
    inteligencia: "interpessoal"
  },
  {
    id: 12,
    categoria: 'administracao',
    texto: "Gosto de planejar eventos, como uma festa de aniversário ou um encontro de fãs de anime, pensando em cada detalhe para que tudo saia perfeito.",
    inteligencia: "intrapessoal"
  },
  {
    id: 13,
    categoria: 'administracao',
    texto: "Quando vejo um grupo de heróis em um anime, percebo que a organização e a comunicação entre eles são essenciais para vencer os vilões.",
    inteligencia: "interpessoal"
  },
  {
    id: 14,
    categoria: 'administracao',
    texto: "Eu me sinto bem em ajudar a organizar a casa, a escola ou até mesmo a minha coleção de mangás e figures, deixando tudo em ordem.",
    inteligencia: "espacial"
  },
  {
    id: 15,
    categoria: 'administracao',
    texto: "A ideia de gerenciar um café temático de anime, cuidando das finanças, do estoque e do atendimento aos clientes, me parece interessante.",
    inteligencia: "interpessoal"
  },
  {
    id: 16,
    categoria: 'administracao',
    texto: "Tenho facilidade em lidar com pessoas, resolver pequenos conflitos e fazer com que todos trabalhem juntos, como um bom capitão de equipe.",
    inteligencia: "interpessoal"
  },
  {
    id: 17,
    categoria: 'administracao',
    texto: "Gosto de criar listas, cronogramas e orçamentos para minhas atividades, como se estivesse planejando a próxima temporada do meu anime favorito.",
    inteligencia: "lógico-matemática"
  },
  {
    id: 18,
    categoria: 'administracao',
    texto: "Se eu tivesse que liderar um projeto escolar, eu me dedicaria a delegar tarefas, motivar a equipe e garantir que os prazos fossem cumpridos.",
    inteligencia: "interpessoal"
  },
  {
    id: 19,
    categoria: 'administracao',
    texto: "Acompanhar o dinheiro que gasto e o que recebo, como se fosse o tesouro de um pirata, é algo que faço com atenção.",
    inteligencia: "lógico-matemática"
  },
  {
    id: 20,
    categoria: 'administracao',
    texto: "A ideia de ser o(a) responsável por fazer uma empresa de animes crescer, cuidando de todas as partes do negócio, me parece um desafio empolgante.",
    inteligencia: "interpessoal"
  }
]

function App() {
  const [etapa, setEtapa] = useState('inicio') // inicio, teste, resultado
  const [perguntaAtual, setPerguntaAtual] = useState(0)
  const [respostas, setRespostas] = useState({})
  const [resultado, setResultado] = useState(null)

  const calcularResultado = () => {
    let pontuacaoInformatica = 0
    let pontuacaoAdministracao = 0
    
    const inteligenciasPontuacao = {
      "linguística": 0,
      "lógico-matemática": 0,
      "espacial": 0,
      "corporal-cinestésica": 0,
      "interpessoal": 0,
      "intrapessoal": 0
    }

    perguntas.forEach(pergunta => {
      const pontuacao = respostas[pergunta.id] || 0
      
      if (pergunta.categoria === 'informatica') {
        pontuacaoInformatica += pontuacao
      } else {
        pontuacaoAdministracao += pontuacao
      }
      
      inteligenciasPontuacao[pergunta.inteligencia] += pontuacao
    })

    const totalGeral = pontuacaoInformatica + pontuacaoAdministracao
    const percInformatica = totalGeral > 0 ? (pontuacaoInformatica / totalGeral) * 100 : 50
    const percAdministracao = totalGeral > 0 ? (pontuacaoAdministracao / totalGeral) * 100 : 50
    
    const diferenca = Math.abs(pontuacaoInformatica - pontuacaoAdministracao)
    
    let recomendacao, cursoRecomendado, explicacao
    
    if (diferenca <= 3) {
      recomendacao = "EMPATE"
      cursoRecomendado = "Ambos os cursos"
      explicacao = "Você tem afinidade equilibrada com ambas as áreas! Considere seus interesses pessoais e oportunidades de mercado para decidir."
    } else if (pontuacaoInformatica > pontuacaoAdministracao) {
      recomendacao = "INFORMÁTICA"
      cursoRecomendado = "Técnico em Informática"
      if (diferenca <= 6) {
        explicacao = "Você tem uma leve tendência para a área de Informática. Suas habilidades lógicas e interesse por tecnologia se destacam."
      } else {
        explicacao = "Você tem uma forte afinidade com a área de Informática! Suas habilidades técnicas e lógicas são muito evidentes."
      }
    } else {
      recomendacao = "ADMINISTRAÇÃO"
      cursoRecomendado = "Técnico em Administração"
      if (diferenca <= 6) {
        explicacao = "Você tem uma leve tendência para a área de Administração. Suas habilidades organizacionais e interpessoais se destacam."
      } else {
        explicacao = "Você tem uma forte afinidade com a área de Administração! Suas habilidades de liderança e organização são muito evidentes."
      }
    }

    const inteligenciasOrdenadas = Object.entries(inteligenciasPontuacao)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 3)

    return {
      cursoRecomendado,
      recomendacao,
      explicacao,
      pontuacaoInformatica,
      pontuacaoAdministracao,
      percentualInformatica: Math.round(percInformatica * 10) / 10,
      percentualAdministracao: Math.round(percAdministracao * 10) / 10,
      inteligenciasDominantes: inteligenciasOrdenadas,
      diferenca
    }
  }

  const responderPergunta = (pontuacao) => {
    const novasRespostas = { ...respostas, [perguntas[perguntaAtual].id]: pontuacao }
    setRespostas(novasRespostas)
    
    if (perguntaAtual < perguntas.length - 1) {
      setPerguntaAtual(perguntaAtual + 1)
    } else {
      // Calcular resultado
      const resultadoFinal = calcularResultado()
      setResultado(resultadoFinal)
      setEtapa('resultado')
    }
  }

  const reiniciarTeste = () => {
    setEtapa('inicio')
    setPerguntaAtual(0)
    setRespostas({})
    setResultado(null)
  }

  const progresso = ((perguntaAtual + 1) / perguntas.length) * 100

  if (etapa === 'inicio') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl bg-white/10 backdrop-blur-lg border-white/20 text-white">
          <CardHeader className="text-center space-y-4">
            <div className="flex justify-center">
              <div className="bg-gradient-to-r from-pink-500 to-violet-500 p-4 rounded-full">
                <Star className="w-12 h-12 text-white" />
              </div>
            </div>
            <CardTitle className="text-4xl font-bold bg-gradient-to-r from-pink-400 to-violet-400 bg-clip-text text-transparent">
              Teste Vocacional Anime
            </CardTitle>
            <CardDescription className="text-xl text-gray-200">
              Informática ou Administração?
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center space-y-4">
              <p className="text-lg text-gray-200">
                Olá, futuro(a) herói(heroína) do mundo digital ou mestre(a) da organização! 
                Prepare-se para uma aventura onde suas escolhas vão revelar qual caminho técnico combina mais com você.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="bg-blue-500/20 p-4 rounded-lg border border-blue-400/30">
                  <Zap className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                  <h3 className="font-semibold text-blue-300">Informática</h3>
                  <p className="text-sm text-gray-300">Códigos, inovações e tecnologia</p>
                </div>
                <div className="bg-green-500/20 p-4 rounded-lg border border-green-400/30">
                  <Users className="w-8 h-8 text-green-400 mx-auto mb-2" />
                  <h3 className="font-semibold text-green-300">Administração</h3>
                  <p className="text-sm text-gray-300">Estratégia, organização e liderança</p>
                </div>
              </div>
              <div className="bg-yellow-500/20 p-4 rounded-lg border border-yellow-400/30 mt-4">
                <p className="text-sm text-yellow-200">
                  <strong>20 perguntas</strong> • <strong>5 minutos</strong> • Baseado na Teoria das Inteligências Múltiplas
                </p>
              </div>
            </div>
            <Button 
              onClick={() => setEtapa('teste')} 
              className="w-full bg-gradient-to-r from-pink-500 to-violet-500 hover:from-pink-600 hover:to-violet-600 text-white font-semibold py-3 text-lg"
            >
              Começar Aventura! ⚡
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (etapa === 'teste') {
    const pergunta = perguntas[perguntaAtual]
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-white font-semibold">
                Pergunta {perguntaAtual + 1} de {perguntas.length}
              </span>
              <Badge variant="secondary" className="bg-white/20 text-white">
                {pergunta.categoria === 'informatica' ? '💻 TI' : '📊 ADM'}
              </Badge>
            </div>
            <Progress value={progresso} className="h-3 bg-white/20" />
          </div>

          <Card className="bg-white/10 backdrop-blur-lg border-white/20 text-white">
            <CardHeader>
              <CardTitle className="text-2xl leading-relaxed">
                {pergunta.texto}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <p className="text-gray-300 mb-6">
                  Escolha a opção que melhor te representa:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <Button
                    onClick={() => responderPergunta(1)}
                    variant="outline"
                    className="h-auto p-4 text-left bg-red-500/20 border-red-400/30 hover:bg-red-500/30 text-white"
                  >
                    <div>
                      <div className="font-semibold">1 - Não sou eu!</div>
                      <div className="text-sm text-gray-300">Discordo totalmente</div>
                    </div>
                  </Button>
                  <Button
                    onClick={() => responderPergunta(2)}
                    variant="outline"
                    className="h-auto p-4 text-left bg-orange-500/20 border-orange-400/30 hover:bg-orange-500/30 text-white"
                  >
                    <div>
                      <div className="font-semibold">2 - Mais ou menos...</div>
                      <div className="text-sm text-gray-300">Discordo parcialmente</div>
                    </div>
                  </Button>
                  <Button
                    onClick={() => responderPergunta(3)}
                    variant="outline"
                    className="h-auto p-4 text-left bg-blue-500/20 border-blue-400/30 hover:bg-blue-500/30 text-white"
                  >
                    <div>
                      <div className="font-semibold">3 - Acho que sim!</div>
                      <div className="text-sm text-gray-300">Concordo parcialmente</div>
                    </div>
                  </Button>
                  <Button
                    onClick={() => responderPergunta(4)}
                    variant="outline"
                    className="h-auto p-4 text-left bg-green-500/20 border-green-400/30 hover:bg-green-500/30 text-white"
                  >
                    <div>
                      <div className="font-semibold">4 - Com certeza sou eu!</div>
                      <div className="text-sm text-gray-300">Concordo totalmente</div>
                    </div>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  if (etapa === 'resultado') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4">
        <div className="max-w-4xl mx-auto space-y-6">
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 text-white">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-4 rounded-full">
                  <Trophy className="w-12 h-12 text-white" />
                </div>
              </div>
              <CardTitle className="text-4xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                Resultado da Sua Aventura!
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <h2 className="text-3xl font-bold mb-2">
                  {resultado.cursoRecomendado}
                </h2>
                <p className="text-xl text-gray-200">
                  {resultado.explicacao}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-blue-500/20 p-6 rounded-lg border border-blue-400/30">
                  <div className="flex items-center mb-3">
                    <Zap className="w-6 h-6 text-blue-400 mr-2" />
                    <h3 className="text-xl font-semibold text-blue-300">Informática</h3>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Pontuação:</span>
                      <span className="font-bold">{resultado.pontuacaoInformatica}/40</span>
                    </div>
                    <Progress 
                      value={resultado.percentualInformatica} 
                      className="h-3 bg-blue-900/50"
                    />
                    <div className="text-right text-sm text-blue-300">
                      {resultado.percentualInformatica}%
                    </div>
                  </div>
                </div>

                <div className="bg-green-500/20 p-6 rounded-lg border border-green-400/30">
                  <div className="flex items-center mb-3">
                    <Users className="w-6 h-6 text-green-400 mr-2" />
                    <h3 className="text-xl font-semibold text-green-300">Administração</h3>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Pontuação:</span>
                      <span className="font-bold">{resultado.pontuacaoAdministracao}/40</span>
                    </div>
                    <Progress 
                      value={resultado.percentualAdministracao} 
                      className="h-3 bg-green-900/50"
                    />
                    <div className="text-right text-sm text-green-300">
                      {resultado.percentualAdministracao}%
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-purple-500/20 p-6 rounded-lg border border-purple-400/30">
                <div className="flex items-center mb-4">
                  <Brain className="w-6 h-6 text-purple-400 mr-2" />
                  <h3 className="text-xl font-semibold text-purple-300">Suas Inteligências Dominantes</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {resultado.inteligenciasDominantes.map(([inteligencia, pontuacao], index) => (
                    <div key={inteligencia} className="text-center">
                      <div className="text-2xl font-bold text-purple-300">
                        #{index + 1}
                      </div>
                      <div className="font-semibold capitalize text-white">
                        {inteligencia.replace('-', '-')}
                      </div>
                      <div className="text-sm text-gray-300">
                        {pontuacao} pontos
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="text-center space-y-4">
                <p className="text-gray-300">
                  Lembre-se: este teste é uma orientação inicial. Explore ambas as áreas, 
                  converse com profissionais e considere suas paixões pessoais!
                </p>
                <Button 
                  onClick={reiniciarTeste}
                  className="bg-gradient-to-r from-pink-500 to-violet-500 hover:from-pink-600 hover:to-violet-600 text-white font-semibold px-8 py-3"
                >
                  Fazer Teste Novamente
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return null
}

export default App

