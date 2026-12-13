---
locale: "pt-BR"
section: "auto-privacy"
slug: "index"
title: "Privacidade automática no DeTars"
seoTitle: "Privacidade automática no DeTars: deixe a IA revisar contratos sem expor nomes reais"
description: "A Privacidade automática do DeTars troca nomes e outros textos sensíveis por identificadores no seu computador antes que cheguem ao modelo e depois os restaura na sua visualização. Entenda a diferença em relação à tarja, veja cinco casos de uso e compare modelos de privacidade."
order: 0
---

**Oculte os nomes. Mantenha a história clara.**

Antes de pedir à IA que compare dois contratos, você salva uma cópia de trabalho. Troca as empresas por letras e as pessoas por números. Nove cláusulas depois, a resposta chega: “A responsabilidade pelo pagamento passou da Empresa B para a Empresa A.”

Você passa os dez minutos seguintes consultando sua tabela de equivalências, repetindo uma pergunta:

**Mas afinal, quem é a Empresa A?**

## Privacidade automática e tarja são coisas diferentes

Você aplica tarjas a um documento para entregá-lo a outra pessoa. A Privacidade automática do DeTars existe para que a IA ajude você a trabalhar — e devolva algo que você consiga ler.

Ative a Privacidade automática antes de enviar a primeira mensagem em uma tarefa compatível do Cowork. Localmente, no seu computador, o DeTars troca os textos sensíveis detectados por identificadores consistentes antes que qualquer coisa chegue ao modelo. Alterne para **Visualização do modelo** para conferir exatamente quais identificadores foram enviados. Volte para **Minha visualização** e os nomes reais reaparecem no seu dispositivo — sem tabela de equivalências, sem uma segunda troca manual.

**Um contrato, duas visualizações · Exemplo fictício, identificadores simplificados**

> Visualização do modelo: Na versão antiga, a Empresa A aprova e a Empresa B paga. Na nova versão, a Empresa A faz as duas coisas.

> Minha visualização: Na versão antiga, a Brookside Books aprova e a Valley Press paga. Na nova versão, a Brookside Books faz as duas coisas.

Com os nomes reais de volta, a verdadeira pergunta salta da página: **“A Brookside Books sempre só aceitou a entrega. Quem concordou em deixar a conta para a livraria?”**

## Cinco trabalhos em que dispensar a dupla troca manual compensa na hora

**Advocacia e jurídico interno · Dois contratos, três nomes de empresas parecidos.** Compare o contrato principal, o aditivo e a conversa por e-mail para ver quem entrega, aprova e paga. Confira se nomes de empresas e contatos estão mascarados para o modelo enquanto números de cláusulas e prazos permanecem legíveis; o que volta para sua mesa é uma tabela interna com nomes reais e citações exatas.

**Compras e parcerias · Às vezes, uma palavra comum é o segredo.** *Paper Plane* é um projeto ainda não anunciado, e seu fornecedor usa duas abreviações nos e-mails. Acrescente o codinome, o nome completo e as duas abreviações a **Sempre mascarar** antes de comparar três orçamentos de entrega; para trechos inteiros sensíveis, como preços-alvo, fórmulas ou estratégia, inclua apenas as seções realmente necessárias à comparação.

**Serviço público · Oculte a data de nascimento, mantenha o prazo.** Para correspondências autorizadas para uso com IA, confira nomes, telefones, endereços e datas de nascimento e peça uma linha do tempo que deixe bem claras a data de recebimento, 12 de junho, e a data-limite de resposta, 19 de junho. De volta a Minha visualização, a equipe acompanha cada caso pelo nome real.

**Investigadores e equipes de casos · Três testemunhas, uma tarde.** Ao trabalhar com registros textuais autorizados, dê a cada testemunha um identificador estável e mapeie quem viu o quê em primeira mão, quem ouviu de outra pessoa e onde dois relatos entram em conflito. Confira na Visualização do modelo se nenhum nome, data de nascimento ou telefone escapou e depois compare a linha do tempo com os originais em Minha visualização.

**Em casa · Organizando a correspondência do seguro de um dos seus pais.** Você só precisa saber qual comprovante está faltando e para quem ligar amanhã. Deixe a detecção mascarar nomes e dados de contato, acrescente qualquer número de apólice sensível a **Sempre mascarar** e leia sua lista de ligações pronta com os nomes reais restaurados.

## Já usa um modelo de privacidade ou ferramenta de tarja? Devo trocar?

- **Continue como está** se você já integrou um detector aos seus sistemas com vocabulário ajustado e fluxo de revisão. Se quiser saber como a detecção se compara isoladamente, pode testar o modelo aberto DeTars-PII de forma independente.
- **Continue como está** com ferramentas dedicadas de tarja e revisão sempre que precisar produzir uma cópia irreversivelmente expurgada para divulgação externa. A Privacidade automática mantém seus originais intactos, e os rascunhos de trabalho locais contêm nomes reais.
- **Troque** se toda semana você substitui nomes reais antes de pedir algo à IA e os reinsere depois de cada revisão. O DeTars reúne detecção, substituição por identificadores, inspeção e restauração local em uma única tarefa.

## Escolhendo um detector de privacidade? Faça duas perguntas opostas.

**O que escapou? E quantas palavras úteis foram apagadas?**

Não escolha apenas pelas médias. Teste um trecho fictício no formato dos arquivos com que você trabalha: um nome repetido, duas empresas com nomes parecidos, uma data de nascimento, uma data de entrega e um código de projeto que só sua equipe reconheceria:

> “Contato: Maya Brook. Data de nascimento: 3 de fevereiro de 1990. A Brookside Books fará a entrega à Brookside Print até 19 de junho. Projeto: Paper Plane. Avise Maya Brook após a aceitação.”

**Publicado pela equipe DeTars · DeTars-PII 3.1**

Avaliamos modelos em 600 documentos sintéticos recém-gerados, em dez idiomas. Abaixo estão três modelos com médias entre os idiomas: **Não mascarados** mede a parcela de caracteres sensíveis que ficou exposta; **Mascarados em excesso por 1.000** conta os caracteres comuns mascarados a cada mil caracteres de entrada.

| Detector | Não mascarados | Mascarados em excesso por 1.000 |
|:--|--:|--:|
| DeTars-PII | **4.0%** | 12.2 |
| Urchade GLiNER multi-PII | 7.2% | 31.0 |
| OpenAI Privacy Filter | 21.3% | **7.1** |

A troca é clara. Nesse conjunto de testes, o DeTars-PII deixou exposta a menor parcela de texto sensível, enquanto o OpenAI Privacy Filter preservou mais texto comum. Na comparação por idioma, o Urchade deixou passar menos caracteres sensíveis que o DeTars-PII em coreano e português, ao custo de mascarar mais que o dobro de texto comum.

Um detalhe do escopo importa para quem trabalha com negócios comerciais: este teste pontua nomes de empresas, que o OpenAI Privacy Filter não trata como uma categoria separada. Antes de decidir, teste uma amostra fictícia no seu idioma e no formato dos seus documentos e avalie com seus próprios olhos.

[Resultados e desenho do teste](https://huggingface.co/DeTars/DeTars-PII) · [Compare usando texto fictício](https://huggingface.co/spaces/DeTars/DeTars-PII-Compare)

## Três verificações rápidas na sua primeira tarefa

1. **Proteja informações sensíveis conhecidas antes de enviar.** Coloque nomes de clientes, abreviações e códigos de projeto em **Sempre mascarar** logo no início — a prévia mostra o que já foi detectado, não uma auditoria exaustiva de todos os anexos. Confira também as configurações de **busca por nomes reais**: nomes de empresas e endereços podem ser pesquisados em texto simples por padrão, então desative essas buscas em tarefas sensíveis ou simplesmente peça à equipe que não pesquise na web ao comparar dois documentos.
2. **Forneça texto extraível.** A Privacidade automática funciona com Word, PDF, Excel e e-mails em texto — ela não desfoca pixels dentro de fotos ou páginas digitalizadas. Mantenha materiais restritos a uso apenas local ou em rede isolada no ambiente aprovado para eles.
3. **Confira o painel durante o trabalho e o arquivo final antes de enviá-lo.** No painel de privacidade da tarefa, examine termos reais, identificadores e contagens; qualquer falha corrigida vale para as solicitações seguintes. **Antes de compartilhar externamente, confira a própria entrega final** — um rascunho de trabalho local contém nomes reais restaurados e não é uma cópia com tarjas.

[Voltar ao guia](/pt-br/switch/#office-work) · [Baixar o DeTars](/pt-br/download/)
