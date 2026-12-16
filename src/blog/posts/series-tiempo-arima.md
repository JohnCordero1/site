---
title: "Series de tiempo en R: de los datos al pronóstico"
date: "2024-02-08"
description: "Guía práctica para analizar y pronosticar series de tiempo económicas usando los paquetes forecast y tseries en R. Cubrimos estacionariedad, ARIMA y evaluación de pronósticos."
tags: ["R", "Series de tiempo", "ARIMA", "Forecasting"]
readTime: 12
---

# Series de tiempo en R: de los datos al pronóstico

Muchos datos económicos son series de tiempo: PBI trimestral, inflación mensual, tipo de cambio diario. En este post construimos un pipeline completo desde los datos crudos hasta el pronóstico.

## ¿Qué hace especiales a las series de tiempo?

A diferencia de datos de corte transversal, en una serie de tiempo **el orden importa** y las observaciones no son independientes entre sí. El PBI de hoy depende del de ayer.

Esto viola el supuesto de independencia de OLS clásico, por eso necesitamos métodos especiales.

## Paso 1: Exploración inicial

```r
library(tidyverse)
library(forecast)
library(tseries)

# Cargamos datos de inflación mensual (ejemplo)
# En la práctica descarga desde tu banco central
set.seed(1)
inflacion <- ts(
  c(3.2, 3.5, 3.8, 4.1, 3.9, 4.3, 4.0, 3.7, 3.5, 3.8,
    4.2, 4.5, 4.8, 5.1, 5.3, 5.0, 4.7, 4.5, 4.8, 5.2,
    5.5, 5.8, 6.0, 5.7) + rnorm(24, 0, 0.2),
  start = c(2022, 1),
  frequency = 12
)

# Gráfico base
autoplot(inflacion) +
  labs(title = "Inflación mensual (%)",
       x = "Fecha", y = "Inflación (%)") +
  theme_minimal()
```

## Paso 2: ¿La serie es estacionaria?

Una serie **estacionaria** tiene media y varianza constantes en el tiempo. La mayoría de series macroeconómicas **no lo son**.

Usamos el test **ADF (Augmented Dickey-Fuller)**:

```r
# H0: la serie tiene raíz unitaria (no es estacionaria)
adf.test(inflacion)

# Si p-value > 0.05 → diferenciamos
inflacion_diff <- diff(inflacion)
adf.test(inflacion_diff)
```

Si el p-value del test ADF es mayor a 0.05, la serie tiene raíz unitaria y debemos diferenciarla antes de modelar.

## Paso 3: Identificar el modelo ARIMA

```r
# La función auto.arima elige el mejor modelo automáticamente
modelo_arima <- auto.arima(
  inflacion,
  seasonal     = TRUE,
  stepwise     = FALSE,   # búsqueda exhaustiva
  approximation= FALSE
)

summary(modelo_arima)
```

`auto.arima` usa el **criterio de información AIC** para seleccionar el orden $(p, d, q)$ del modelo.

## Paso 4: Diagnóstico de residuos

```r
# Los residuos deben comportarse como ruido blanco
checkresiduals(modelo_arima)

# Test de Ljung-Box: H0 = no hay autocorrelación
Box.test(residuals(modelo_arima), lag = 12, type = "Ljung-Box")
```

Si el p-value del test Ljung-Box es mayor a 0.05, los residuos son ruido blanco y el modelo es adecuado.

## Paso 5: Pronóstico

```r
# Pronosticamos 6 meses hacia adelante
pronostico <- forecast(modelo_arima, h = 6)

# Visualización con intervalos de confianza
autoplot(pronostico) +
  labs(
    title    = "Pronóstico de inflación",
    subtitle = "Modelo ARIMA con intervalos al 80% y 95%",
    x = "Fecha", y = "Inflación (%)"
  ) +
  theme_minimal()
```

## Evaluación del modelo

```r
# Métricas de error en muestra
accuracy(modelo_arima)

# Para evaluación fuera de muestra, reserva los últimos 6 meses
train <- window(inflacion, end = c(2023, 6))
test  <- window(inflacion, start = c(2023, 7))

modelo_train <- auto.arima(train)
pred         <- forecast(modelo_train, h = length(test))

accuracy(pred, test)
```

Las métricas clave son **MAE** (error absoluto medio) y **RMSE** (raíz del error cuadrático medio). Compara siempre contra un modelo naive (predicción = último valor).