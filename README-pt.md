# dsh-bid-ca-precheck

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Pré-verifique registros de resposta de conformidade em licitações quanto à completude e consistência interna com um pacote versionado de regras (BC-001…BC-006), sinalizando respostas em branco, cláusulas duplicadas, ausência de evidências e marcadores residuais.

![Cartão da ferramenta dsh-bid-ca-precheck](docs/assets/dsh-bid-ca-precheck-tool-card-2026-12-13.png)

## Visão geral

`dsh-bid-ca-precheck` é um plugin local e somente leitura do DeepSeek Harness (DSH) para especialistas em licitações e agências contratantes. Ele analisa registros JSON/YAML de conformidade (com cabeçalhos em chinês ou inglês) segundo `rules/bid-ca-precheck.yaml` para localizar respostas ausentes, veredictos fora do vocabulário, números de cláusula duplicados, cabeçalhos incompletos, itens de alto risco sem comprovação e placeholders de modelo não substituídos.

## Início rápido

### 1. Instalar o plugin

```bash
dsh plugin --profile <name> add dsh-bid-ca-precheck
```

### 2. Executar com a amostra incluída

Digite no chat do DeepSeek Harness:

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

O plugin avalia `samples/quickstart/input/BC-001-unsafe.json` e retorna os achados (1 `warn`, `skipped: 2`) com linha e coluna correspondentes.

![Exemplo de início rápido do dsh-bid-ca-precheck](docs/assets/quickstart.png)

## Principais recursos

- **6 regras declarativas (BC-001…BC-006)**: Definidas em `rules/bid-ca-precheck.yaml`, permitindo ajustar listas de placeholders e palavras-chave de alto risco sem alterar código.
- **Zero decisões `error`**: Testes automatizados garantem que nenhuma regra emita `error` (`derived-from-principle` limita-se a `warn` e `institutional-configuration` a `info`), preservando o julgamento da comissão de licitação.
- **Detecção de duplicidades e placeholders**: `BC-003` verifica unicidade de cláusulas ignorando espaços; `BC-006` captura resíduos como `【`, `】`, `{{`, `}}`, `XXX`, `待填` e `TBD`.
- **Sem aprovação silenciosa**: `BC-002` (`values`) e `BC-005` (`highRiskKeywords`) vêm vazias e reportam `skipped` explicitamente até serem configuradas.

## Como funciona

Executado localmente como ESM somente leitura, sem rede nem chamadas a modelos externos: analisa o registro, aplica `BC-001…BC-006` e retorna `issues`, `skipped`, `warnings` e um aviso legal obrigatório.

![Fluxo de trabalho do dsh-bid-ca-precheck](docs/assets/dsh-bid-ca-precheck-flow-v5-light.svg)

## Comandos, ferramentas e interface

| Ferramenta | Nível de risco | Finalidade |
|---|---|---|
| `bid_ca_precheck` | R0 (Somente leitura) | Avalia registros JSON/YAML de conformidade com BC-001…BC-006 e gera relatório estruturado |

Consulte [docs/configuration.md](docs/configuration.md) para detalhes das 6 regras, bases normativas e chaves de configuração.

## Configuração

Pronto para uso com `rules/bid-ca-precheck.yaml`. É possível sobrescrever `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes` e `timeoutMs` (padrão `120000`) em `cordis.patch.yml`. Detalhes completos em [docs/configuration.md](docs/configuration.md).

## Limites de segurança, permissões e limitações conhecidas

- **Offline e somente leitura**: Não altera arquivos originais nem envia dados pela rede, mantendo o sigilo da proposta localmente.
- **Apenas pré-verificação de registro**: Não decide validade, desvio substancial ou desclassificação da proposta—competência exclusiva da comissão avaliadora.
- **Formato de entrada**: Suporta JSON/YAML nativamente; converta planilhas Excel no chat antes da verificação.

## Compatibilidade

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adaptado ao modo PTC padrão de `0.4.1-alpha.1`) · Node.js `^24.22.3 || >=26.13.1` · Verificador de regras offline somente leitura

## Extensões e uso avançado

- Configure `values` em `BC-002` e `highRiskKeywords` em `BC-005` para ativar o vocabulário e as verificações de evidência da sua organização.
- Instale todo o pacote `tender` via `dsh-check-pack` (`./install-pack.sh --pack tender`).

## FAQ

**P: Por que `BC-002` e `BC-005` vêm como `skipped` por padrão?**
R: Ambas dependem de listas específicas da organização (`values` e `highRiskKeywords`), enviadas vazias para evitar suposições; basta preenchê-las para ativar.

**P: `BC-003` trata `3.2` e ` 3.2 ` como duplicados?**
R: Sim, espaços em branco são ignorados na comparação de identificadores de cláusula.

**P: `BC-001` julga se a resposta atende materialmente ao requisito?**
R: Não, verifica apenas se a coluna `response` está preenchida.

## Ecossistema e interoperabilidade

- Integra o pacote de domínio `tender` no `dsh-check-pack`.
- Veja todos os plugins PerryLink em [docs/family.md](docs/family.md).

## Desenvolvimento e licença

```bash
pnpm install
pnpm run check
```

`pnpm run check` executa `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`.

Licenciado sob [Apache-2.0](LICENSE).
