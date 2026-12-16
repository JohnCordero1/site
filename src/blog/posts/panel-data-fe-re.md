---
title: "Datos de panel: efectos fijos vs efectos aleatorios"
date: "2024-01-20"
description: "Cuando tus datos tienen dimensión individual y temporal, los modelos de panel controlan la heterogeneidad no observada. Aquí aprenderás a elegir entre efectos fijos y aleatorios, y a implementarlos en R."
tags: ["R", "Econometría", "Panel data", "Efectos fijos"]
readTime: 10
---

# Datos de panel: efectos fijos vs efectos aleatorios

Los datos de panel —también llamados datos longitudinales— combinan una dimensión **transversal** (individuos, países, empresas) y una dimensión **temporal**. Esta estructura extra nos da superpoderes para controlar variables que no observamos.

## ¿Por qué son útiles los datos de panel?

Imagina que estudias el efecto del salario mínimo sobre el empleo en 20 países durante 10 años. Cada país tiene características propias (cultura laboral, instituciones) que no puedes medir directamente.

Con datos de panel puedes **controlar por esas diferencias no observadas** que son constantes en el tiempo, algo imposible con una sola encuesta.

## El modelo general

$$y_{it} = \alpha_i + \beta X_{it} + \epsilon_{it}$$

Donde $\alpha_i$ captura todo lo no observado que es específico al individuo $i$ y constante en el tiempo.

## Efectos Fijos (FE) vs Efectos Aleatorios (RE)

| Característica | Efectos Fijos | Efectos Aleatorios |
|---|---|---|
| Supuesto clave | $\alpha_i$ correlaciona con $X$ | $\alpha_i$ no correlaciona con $X$ |
| Variables invariantes en el tiempo | Las elimina | Las mantiene |
| Uso típico | Micro (países, firmas) | Macro, muestras aleatorias |

## Implementación en R con `plm`

```r
library(plm)
library(tidyverse)

# Datos de ejemplo: PBI y apertura comercial
# en 15 países, 20 años
data("Grunfeld", package = "plm")

# Declaramos el panel
panel <- pdata.frame(Grunfeld, index = c("firm", "year"))

# Modelo de Efectos Fijos
modelo_fe <- plm(
  inv ~ value + capital,
  data   = panel,
  model  = "within",   # "within" = efectos fijos
  effect = "individual"
)

summary(modelo_fe)
```

## Modelo de Efectos Aleatorios

```r
modelo_re <- plm(
  inv ~ value + capital,
  data  = panel,
  model = "random"
)

summary(modelo_re)
```

## El test de Hausman: ¿FE o RE?

Este test es clave. La hipótesis nula es que RE es consistente (no hay correlación entre $\alpha_i$ y $X$).

```r
hausman_test <- phtest(modelo_fe, modelo_re)
print(hausman_test)

# Regla práctica:
# p-value < 0.05 → Rechazas H0 → Usa Efectos Fijos
# p-value > 0.05 → No rechazas H0 → Puedes usar RE
```

## Errores estándar robustos

En panel data es común tener heterocedasticidad y autocorrelación. Usa errores **clustered** a nivel individual:

```r
library(lmtest)
library(sandwich)

# Errores estándar clustered
coeftest(
  modelo_fe,
  vcov = vcovHC(modelo_fe, type = "HC1", cluster = "group")
)
```

## Comparación de modelos

```r
# Tabla comparativa limpia
library(stargazer)
stargazer(
  modelo_fe, modelo_re,
  type   = "text",
  column.labels = c("Efectos Fijos", "Efectos Aleatorios"),
  title  = "Inversión: modelos de panel"
)
```

## Checklist antes de publicar resultados

- [ ] ¿Hiciste el test de Hausman?
- [ ] ¿Reportas errores estándar robustos (clustered)?
- [ ] ¿Verificaste si hay efectos de tiempo además de individuales?
- [ ] ¿Tienes suficiente variación within para identificar el efecto?

> **Tip:** Si usas efectos fijos individuales **y** de tiempo, estás controlando todo lo no observado que es constante en cualquiera de las dos dimensiones. Esto se llama modelo de doble vía (*two-way FE*) y es el estándar en economía aplicada moderna.
