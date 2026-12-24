# dsh-bid-ca-precheck

![dsh-bid-ca-precheck tool card](docs/assets/dsh-bid-ca-precheck-tool-card-2026-12-13.png)

<!-- automd:npm-downloads -->
> Descargas acumuladas en npm: **6,214** (2026-10-07 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-10-07:2026-12-21/dsh-bid-ca-precheck); conteo bruto de npm incl. CI/espejos/bots)
<!-- /automd:npm-downloads -->

## Descripción general

`dsh-bid-ca-precheck` es un complemento de DeepSeek Harness (DSH) que ejecuta verificaciones previas declarativas (`BC-001…BC-006`) sobre borradores de documentos de licitación y certificados de CA utilizando `rules/bid-ca-precheck.yaml`. Devuelve hallazgos de riesgo estructurados sin emitir juicios de error bloqueantes.

## Inicio rápido

Instale el complemento:

```bash
dsh plugin --profile <name> add dsh-bid-ca-precheck
```

Ejecute una comprobación rápida con la entrada de ejemplo:

- Entrada: `samples/quickstart/input/BC-001-unsafe.json`
- Resultado esperado: 1 hallazgo `warn` y `skipped: 2`.

![quickstart](docs/assets/quickstart.png)

## Capacidades principales

- Ejecuta 6 reglas declarativas (`BC-001` a `BC-006`) definidas en `rules/bid-ca-precheck.yaml`.
- No emite dictámenes de tipo `error`; los problemas se notifican como advertencias para revisión humana.
- `BC-003` detecta duplicados sin distinguir espacios en blanco.
- `BC-006` detecta marcadores de posición como `【`, `】`, `{{`, `}}`, `XXX`, `待填` y `TBD`.
- `BC-002` (`values`) y `BC-005` (`highRiskKeywords`) se omiten de forma explícita cuando faltan sus entradas requeridas.

## Cómo funciona

![dsh-bid-ca-precheck flow](docs/assets/dsh-bid-ca-precheck-flow-v5-light.svg)

El complemento carga las reglas declarativas YAML, evalúa los campos del documento de entrada en modo de solo lectura y devuelve los hallazgos estructurados junto con la lista de reglas omitidas.

## Comandos, herramientas e interfaz

- Herramienta: `bid_ca_precheck`
- Nivel de riesgo: `R0` (solo lectura)

## Configuración

| Clave | Tipo / Valor predeterminado | Descripción |
| :--- | :--- | :--- |
| `rulesFile` | string | Ruta opcional al archivo YAML de reglas personalizadas |
| `disabledRules` | string[] | Lista de identificadores de regla que se desactivarán |
| `onlyRules` | string[] | Lista de identificadores de regla que se ejecutarán exclusivamente |
| `skipNotes` | boolean | Incluye notas explicativas para las reglas omitidas |
| `timeoutMs` | `120000` | Tiempo máximo de espera en milisegundos |

## Límites de seguridad

- Operación estrictamente de solo lectura (`R0`).
- No modifica archivos de origen ni envía datos a servicios externos.
- Los resultados sirven como verificación previa asistida y no sustituyen la revisión legal ni de cumplimiento oficial.

## Compatibilidad

- Versión de DSH: `>=0.4.0-alpha.1 <0.5.0-0`
- Node.js: `>=24.9.0 <25`

## Extensiones

- Amplíe las listas de palabras clave o valores en `BC-002` y `BC-005`.
- Se integra con `dsh-check-pack` mediante `--pack tender`.

## Preguntas frecuentes

**¿Por qué el complemento no devuelve hallazgos de nivel `error`?**
Las reglas están diseñadas como verificación previa de solo lectura para asistir a los revisores humanos sin bloquear automáticamente el flujo de trabajo.

**¿Por qué aparecen reglas en `skipped`?**
Reglas como `BC-002` (`values`) y `BC-005` (`highRiskKeywords`) se omiten explícitamente cuando el documento de entrada no incluye los campos necesarios.

**¿Cómo ejecuto únicamente un subconjunto de reglas?**
Utilice `onlyRules` para restringir la ejecución o `disabledRules` para omitir reglas específicas.

## Ecosistema

Forma parte del paquete `tender` dentro de la familia de 99 complementos documentada en `docs/family.md`.

## Desarrollo y licencia

```bash
pnpm install
pnpm run check
```

Licencia: Apache-2.0.
