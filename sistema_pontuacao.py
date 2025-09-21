#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Sistema de Pontuação e Interpretação do Teste Vocacional Anime
Informática vs Administração
"""

class TesteVocacionalAnime:
    def __init__(self):
        # Perguntas do teste (1-10 para Informática, 11-20 para Administração)
        self.perguntas = {
            # Informática (TI)
            1: "Quando um personagem de anime usa um supercomputador para desvendar um mistério, eu me sinto animado(a) para entender como ele funciona e até tentar criar algo parecido.",
            2: "Se um robô gigante quebrou, eu preferiria tentar descobrir qual peça está com defeito e consertá-la, em vez de pedir para outra pessoa fazer.",
            3: "Gosto de montar e desmontar coisas para ver como elas são por dentro, como se estivesse explorando um novo mundo em um jogo de RPG.",
            4: "Passar horas tentando resolver um quebra-cabeça lógico ou um enigma complexo, como os de Death Note, me parece uma atividade divertida e desafiadora.",
            5: "Quando vejo um aplicativo ou jogo novo, penso em como ele foi programado e nas etapas para fazê-lo funcionar.",
            6: "Eu me divirto criando minhas próprias histórias ou mundos digitais, mesmo que seja apenas na minha imaginação ou em um editor de texto simples.",
            7: "A ideia de proteger um sistema de ataques de hackers, como em Sword Art Online, me parece uma missão emocionante e importante.",
            8: "Tenho facilidade em entender instruções complexas ou manuais técnicos, como se estivesse lendo um guia para dominar um novo poder de anime.",
            9: "Gosto de organizar arquivos e pastas no computador de forma lógica, como se estivesse catalogando itens em um inventário de jogo.",
            10: "A ideia de criar um site ou um blog sobre meus animes favoritos me empolga, e eu gostaria de aprender a fazer isso sozinho(a).",
            
            # Administração (ADM)
            11: "Se eu fosse o(a) líder de um grupo de aventureiros em um anime, eu me preocuparia em organizar as tarefas, os recursos e o plano de batalha para garantir o sucesso da missão.",
            12: "Gosto de planejar eventos, como uma festa de aniversário ou um encontro de fãs de anime, pensando em cada detalhe para que tudo saia perfeito.",
            13: "Quando vejo um grupo de heróis em um anime, percebo que a organização e a comunicação entre eles são essenciais para vencer os vilões.",
            14: "Eu me sinto bem em ajudar a organizar a casa, a escola ou até mesmo a minha coleção de mangás e figures, deixando tudo em ordem.",
            15: "A ideia de gerenciar um café temático de anime, cuidando das finanças, do estoque e do atendimento aos clientes, me parece interessante.",
            16: "Tenho facilidade em lidar com pessoas, resolver pequenos conflitos e fazer com que todos trabalhem juntos, como um bom capitão de equipe.",
            17: "Gosto de criar listas, cronogramas e orçamentos para minhas atividades, como se estivesse planejando a próxima temporada do meu anime favorito.",
            18: "Se eu tivesse que liderar um projeto escolar, eu me dedicaria a delegar tarefas, motivar a equipe e garantir que os prazos fossem cumpridos.",
            19: "Acompanhar o dinheiro que gasto e o que recebo, como se fosse o tesouro de um pirata, é algo que faço com atenção.",
            20: "A ideia de ser o(a) responsável por fazer uma empresa de animes crescer, cuidando de todas as partes do negócio, me parece um desafio empolgante."
        }
        
        # Mapeamento das inteligências múltiplas para cada pergunta
        self.mapeamento_inteligencias = {
            # Informática
            1: "lógico-matemática",  # Interesse em computadores e lógica
            2: "espacial",  # Visualização de componentes e estruturas
            3: "corporal-cinestésica",  # Habilidade manual e exploração física
            4: "lógico-matemática",  # Resolução de problemas lógicos
            5: "lógico-matemática",  # Pensamento algorítmico
            6: "linguística",  # Criação de conteúdo digital
            7: "lógico-matemática",  # Segurança e proteção de sistemas
            8: "linguística",  # Compreensão de instruções técnicas
            9: "espacial",  # Organização visual e estrutural
            10: "linguística",  # Criação de conteúdo web
            
            # Administração
            11: "interpessoal",  # Liderança e organização de equipes
            12: "intrapessoal",  # Planejamento pessoal e autoorganização
            13: "interpessoal",  # Percepção da importância da comunicação
            14: "espacial",  # Organização física e visual
            15: "interpessoal",  # Gestão de pessoas e atendimento
            16: "interpessoal",  # Habilidades sociais e resolução de conflitos
            17: "lógico-matemática",  # Planejamento e organização lógica
            18: "interpessoal",  # Liderança e motivação de equipes
            19: "lógico-matemática",  # Controle financeiro e numérico
            20: "interpessoal"  # Gestão empresarial e liderança
        }
    
    def calcular_pontuacao(self, respostas):
        """
        Calcula a pontuação para Informática e Administração
        respostas: dicionário {pergunta_id: pontuacao (1-4)}
        """
        pontuacao_informatica = 0
        pontuacao_administracao = 0
        
        # Somar pontuações das perguntas de Informática (1-10)
        for i in range(1, 11):
            if i in respostas:
                pontuacao_informatica += respostas[i]
        
        # Somar pontuações das perguntas de Administração (11-20)
        for i in range(11, 21):
            if i in respostas:
                pontuacao_administracao += respostas[i]
        
        return pontuacao_informatica, pontuacao_administracao
    
    def analisar_inteligencias(self, respostas):
        """
        Analisa quais inteligências múltiplas são mais fortes
        """
        inteligencias_pontuacao = {
            "linguística": 0,
            "lógico-matemática": 0,
            "espacial": 0,
            "corporal-cinestésica": 0,
            "interpessoal": 0,
            "intrapessoal": 0
        }
        
        for pergunta_id, pontuacao in respostas.items():
            if pergunta_id in self.mapeamento_inteligencias:
                inteligencia = self.mapeamento_inteligencias[pergunta_id]
                inteligencias_pontuacao[inteligencia] += pontuacao
        
        # Ordenar por pontuação
        inteligencias_ordenadas = sorted(
            inteligencias_pontuacao.items(), 
            key=lambda x: x[1], 
            reverse=True
        )
        
        return inteligencias_ordenadas
    
    def interpretar_resultado(self, pontuacao_informatica, pontuacao_administracao, inteligencias):
        """
        Interpreta o resultado e gera recomendação
        """
        total_informatica = pontuacao_informatica
        total_administracao = pontuacao_administracao
        
        # Calcular percentuais
        total_geral = total_informatica + total_administracao
        if total_geral > 0:
            perc_informatica = (total_informatica / total_geral) * 100
            perc_administracao = (total_administracao / total_geral) * 100
        else:
            perc_informatica = perc_administracao = 50
        
        # Determinar recomendação
        diferenca = abs(total_informatica - total_administracao)
        
        if diferenca <= 3:
            recomendacao = "EMPATE"
            curso_recomendado = "Ambos os cursos"
            explicacao = "Você tem afinidade equilibrada com ambas as áreas! Considere seus interesses pessoais e oportunidades de mercado para decidir."
        elif total_informatica > total_administracao:
            recomendacao = "INFORMÁTICA"
            curso_recomendado = "Técnico em Informática"
            if diferenca <= 6:
                explicacao = "Você tem uma leve tendência para a área de Informática. Suas habilidades lógicas e interesse por tecnologia se destacam."
            else:
                explicacao = "Você tem uma forte afinidade com a área de Informática! Suas habilidades técnicas e lógicas são muito evidentes."
        else:
            recomendacao = "ADMINISTRAÇÃO"
            curso_recomendado = "Técnico em Administração"
            if diferenca <= 6:
                explicacao = "Você tem uma leve tendência para a área de Administração. Suas habilidades organizacionais e interpessoais se destacam."
            else:
                explicacao = "Você tem uma forte afinidade com a área de Administração! Suas habilidades de liderança e organização são muito evidentes."
        
        # Analisar inteligências dominantes
        top_3_inteligencias = inteligencias[:3]
        
        resultado = {
            "curso_recomendado": curso_recomendado,
            "recomendacao": recomendacao,
            "explicacao": explicacao,
            "pontuacao_informatica": total_informatica,
            "pontuacao_administracao": total_administracao,
            "percentual_informatica": round(perc_informatica, 1),
            "percentual_administracao": round(perc_administracao, 1),
            "inteligencias_dominantes": top_3_inteligencias,
            "diferenca": diferenca
        }
        
        return resultado
    
    def gerar_relatorio_completo(self, respostas):
        """
        Gera relatório completo do teste
        """
        pontuacao_ti, pontuacao_adm = self.calcular_pontuacao(respostas)
        inteligencias = self.analisar_inteligencias(respostas)
        resultado = self.interpretar_resultado(pontuacao_ti, pontuacao_adm, inteligencias)
        
        return resultado

# Exemplo de uso
if __name__ == "__main__":
    teste = TesteVocacionalAnime()
    
    # Exemplo de respostas (todas as perguntas com pontuação 3)
    respostas_exemplo = {i: 3 for i in range(1, 21)}
    
    resultado = teste.gerar_relatorio_completo(respostas_exemplo)
    
    print("=== RESULTADO DO TESTE VOCACIONAL ANIME ===")
    print(f"Curso Recomendado: {resultado['curso_recomendado']}")
    print(f"Explicação: {resultado['explicacao']}")
    print(f"Informática: {resultado['pontuacao_informatica']} pontos ({resultado['percentual_informatica']}%)")
    print(f"Administração: {resultado['pontuacao_administracao']} pontos ({resultado['percentual_administracao']}%)")
    print("\nInteligências Dominantes:")
    for i, (inteligencia, pontuacao) in enumerate(resultado['inteligencias_dominantes'], 1):
        print(f"{i}. {inteligencia.title()}: {pontuacao} pontos")

