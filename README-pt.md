# dsh-bid-ca-precheck

![dsh-bid-ca-precheck tool card](docs/assets/dsh-bid-ca-precheck-tool-card-2026-12-13.png)

<!-- automd:npm-downloads -->
> Downloads acumulados no npm: **6,214** (2026-10-07 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-10-07:2026-12-21/dsh-bid-ca-precheck); contagem bruta do npm incl. CI/espelhos/bots)
<!-- /automd:npm-downloads -->

## Visão geral

`dsh-bid-ca-precheck` é um plugin do DeepSeek Harness (DSH) que executa pré-verificações declarativas (`BC-001…BC-006`) em rascunhos de documentos de licitação e certificados de CA usando `rules/bid-ca-precheck.yaml`. Ele retorna achados de risco estruturados sem emitir decisões bloqueantes de erro.

## Início rápido

Instale o plugin:

```bash
dsh plugin --profile <name> add dsh-bid-ca-precheck
```

Execute uma verificação rápida com o exemplo incluído:

- Entrada: `samples/quickstart/input/BC-001-unsafe.json`
- Resultado esperado: 1 achado `warn` e `skipped: 2`.

![quickstart](docs/assets/quickstart.png)

## Principais recursos

- Executa 6 regras declarativas (`BC-001` a `BC-006`) definidas em `rules/bid-ca-precheck.yaml`.
- Não emite pareceres do tipo `error`; os problemas são reportados como avisos para revisão humana.
- `BC-003` detecta duplicatas sem considerar espaços em branco.
- `BC-006` detecta marcadores de posição como `【`, `】`, `{{`, `}}`, `XXX`, `待填` e `TBD`.
- `BC-002` (`values`) e `BC-005` (`highRiskKeywords`) são ignoradas explicitamente quando faltam as entradas exigidas.

## Como funciona

![dsh-bid-ca-precheck flow](docs/assets/dsh-bid-ca-precheck-flow-v5-light.svg)

O plugin carrega as regras declarativas YAML, avalia os campos do documento de entrada em modo somente leitura e retorna os achados estruturados junto com as regras ignoradas.

## Comandos, ferramentas e interface

- Ferramenta: `bid_ca_precheck`
- Nível de risco: `R0` (somente leitura)

## Configuração

| Chave | Tipo / Padrão | Descrição |
| :--- | :--- | :--- |
| `rulesFile` | string | Caminho opcional para um arquivo YAML de regras personalizadas |
| `disabledRules` | string[] | Lista de identificadores de regras a desativar |
| `onlyRules` | string[] | Lista de identificadores de regras a executar exclusivamente |
| `skipNotes` | boolean | Inclui notas explicativas para as regras ignoradas |
| `timeoutMs` | `120000` | Tempo limite em milissegundos |

## Limites de segurança

- Operação estritamente somente leitura (`R0`).
- Não modifica arquivos de origem nem envia dados para serviços externos.
- Os resultados servem como pré-verificação assistida e não substituem a revisão jurídica ou de conformidade oficial.

## Compatibilidade

- Versão do DSH: `>=0.4.0-alpha.1 <0.5.0-0`
- Node.js: `>=24.9.0 <25`

## Extensões

- Estenda as listas de valores ou palavras-chave em `BC-002` e `BC-005`.
- Integra-se ao `dsh-check-pack` por meio de `--pack tender`.

## Perguntas frequentes

**Por que o plugin não retorna achados de nível `error`?**
As regras foram projetadas como pré-verificação somente leitura para apoiar revisores humanos sem bloquear automaticamente o fluxo de trabalho.

**Por que algumas regras aparecem em `skipped`?**
Regras como `BC-002` (`values`) e `BC-005` (`highRiskKeywords`) são ignoradas explicitamente quando o documento de entrada não fornece os campos necessários.

**Como executar apenas um subconjunto de regras?**
Use `onlyRules` para restringir a execução ou `disabledRules` para ignorar regras específicas.

## Ecossistema

Faz parte do pacote `tender` na família de 99 plugins documentada em `docs/family.md`.

## Desenvolvimento e licença

```bash
pnpm install
pnpm run check
```

Licença: Apache-2.0.
