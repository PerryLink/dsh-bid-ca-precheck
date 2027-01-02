# dsh-bid-ca-precheck

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Verifica previamente registros de respuesta de cumplimiento de licitaciones en busca de integridad y coherencia interna con un paquete de reglas versionado (BC-001…BC-006), señalando respuestas vacías, cláusulas duplicadas, falta de evidencias y marcadores residuales.

![Tarjeta de herramienta dsh-bid-ca-precheck](docs/assets/dsh-bid-ca-precheck-tool-card-2026-12-13.png)

## Descripción general

`dsh-bid-ca-precheck` es un complemento local y de solo lectura de DeepSeek Harness (DSH) para especialistas en licitaciones y agencias convocantes. Analiza registros JSON/YAML de respuesta de cumplimiento (con encabezados en chino o inglés) mediante `rules/bid-ca-precheck.yaml` para detectar respuestas vacías, veredictos fuera de vocabulario, números de cláusula duplicados, encabezados incompletos, filas de alto riesgo sin soporte documental y marcadores de plantilla sin reemplazar.

## Inicio rápido

### 1. Instalar el complemento

```bash
dsh plugin --profile <name> add dsh-bid-ca-precheck
```

### 2. Probar con la muestra incluida

Escribe en el chat de DeepSeek Harness:

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

El complemento evalúa `samples/quickstart/input/BC-001-unsafe.json` y reporta los hallazgos (1 `warn`, `skipped: 2`) con fila y columna exactas.

![Ejemplo de inicio rápido de dsh-bid-ca-precheck](docs/assets/quickstart.png)

## Capacidades principales

- **6 reglas declarativas (BC-001…BC-006)**: Definidas en `rules/bid-ca-precheck.yaml` para personalizar marcadores y palabras clave de alto riesgo sin tocar código.
- **Cero fallos de tipo `error`**: Las pruebas automáticas garantizan que ninguna regla emita `error` (`derived-from-principle` limita en `warn`; `institutional-configuration` en `info`), dejando la adjudicación al comité evaluador.
- **Detección de duplicados y marcadores**: `BC-003` verifica unicidad de cláusulas ignorando espacios; `BC-006` detecta residuos como `【`, `】`, `{{`, `}}`, `XXX`, `待填` y `TBD`.
- **Sin aprobaciones silenciosas**: `BC-002` (`values`) y `BC-005` (`highRiskKeywords`) vienen vacías y reportan `skipped` explícitamente hasta configurarse.

## Cómo funciona

Se ejecuta localmente como ESM de solo lectura sin red ni llamadas a LLM: analiza el registro, ejecuta `BC-001…BC-006` y devuelve `issues`, `skipped`, `warnings` y un descargo obligatorio.

![Flujo de trabajo de dsh-bid-ca-precheck](docs/assets/dsh-bid-ca-precheck-flow-v5-light.svg)

## Comandos, herramientas e interfaz

| Herramienta | Nivel de riesgo | Propósito |
|---|---|---|
| `bid_ca_precheck` | R0 (Solo lectura) | Evalúa registros JSON/YAML de cumplimiento con BC-001…BC-006 y devuelve un informe estructurado |

Consulta [docs/configuration.md](docs/configuration.md) para ver las 6 reglas, referencias normativas y claves de configuración.

## Configuración

Funciona de fábrica con `rules/bid-ca-precheck.yaml`. Puedes sobrescribir `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes` o `timeoutMs` (por defecto `120000`) en `cordis.patch.yml`. Más detalles en [docs/configuration.md](docs/configuration.md).

## Límites de seguridad, permisos y limitaciones conocidas

- **Sin conexión y de solo lectura**: Nunca modifica archivos originales ni realiza peticiones de red, manteniendo la confidencialidad de la oferta en local.
- **Solo verificación de registro**: No determina la validez de una oferta ni su rechazo; esa decisión corresponde exclusivamente al comité evaluador.
- **Formato de entrada**: Lee JSON/YAML de forma nativa; convierte hojas Excel en el chat antes de ejecutar la comprobación.

## Compatibilidad

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adaptado al modo PTC por defecto de `0.4.1-alpha.1`) · Node.js `^24.22.3 || >=26.13.1` · Verificador de reglas local de solo lectura

## Extensiones y uso avanzado

- Configura `values` en `BC-002` y `highRiskKeywords` en `BC-005` para aplicar el vocabulario y las reglas de evidencia de tu organización.
- Instala el paquete completo `tender` mediante `dsh-check-pack` (`./install-pack.sh --pack tender`).

## FAQ

**P: ¿Por qué `BC-002` y `BC-005` aparecen como `skipped` por defecto?**
R: Porque dependen de listas propias de tu organización (`values` y `highRiskKeywords`), que se entregan vacías para no imponer criterios; al completarlas se activan automáticamente.

**P: ¿`BC-003` considera duplicados `3.2` y ` 3.2 `?**
R: Sí, ignora los espacios al comparar identificadores de cláusula.

**P: ¿`BC-001` evalúa si la respuesta cumple sustantivamente el requisito?**
R: No, solo comprueba que la columna `response` no esté vacía.

## Ecosistema e interoperabilidad

- Forma parte del paquete de dominio `tender` en `dsh-check-pack`.
- Explora todos los complementos de PerryLink en [docs/family.md](docs/family.md).

## Desarrollo y licencia

```bash
pnpm install
pnpm run check
```

`pnpm run check` ejecuta `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`.

Distribuido bajo licencia [Apache-2.0](LICENSE).
