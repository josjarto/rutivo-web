# Parche de datos por caducidad — 2026-12-16

Parche listo para revisión, sin fusionar, publicar ni firmar. Aplicar en la
siguiente release sustituyendo `app/public/lines/gzm.json` por `gzm.json`
de esta carpeta.

## GZM (Katowice) — regenerado
- Fuente oficial gratuita: portal de datos abiertos de la metrópoli GZM
  (CC BY 4.0), 13 horarios `schedule_ZTM_2026.12.16_*` publicados el
  2026-12-15/16.
- Vigencia del dato nuevo: servicio desde 2026-12-16 hasta 2027-01-05
  (el empaquetado anterior cubría hasta 2026-12-31).
- Resultado: 489 rutas (antes 491) y 137.530 viajes (antes 124.254).
  Cambios de ruta: desaparecen 8200 (GKS1), 8201 (GKS2), 8202 (T-2) y
  8203 (T31); aparecen 5056 (T56) y 7202 (T31).
- Cobertura en vivo 2026-12-16: feed GTFS-RT de GZM con 1.178 vehículos;
  mapa anterior cubría 1.155, mapa nuevo cubre 1.178 (100 %).
- Verificación sobre copia de la 1.9.131 con el dato aplicado:
  tests 622/622 y test:live OK.

## MARTA (Atlanta) — sin regenerar
- GTFS oficial (Last-Modified 2026-12-07), servicio 2026-12-12 a
  2027-04-16. Las 86 rutas coinciden con lo empaquetado (solo difiere
  la capitalización del color). No hay dato nuevo que aplicar.

## TMB (Barcelona) — sin dato empaquetado que regenerar
- Rutivo no empaqueta mapa de líneas TMB; Barcelona llega por MOTIS
  (7.831 paradas en la ventana comprobada, 207 SUBWAY y 7.355 BUS el
  2026-12-16). El conjunto TMB del NAP consta válido hasta 2026-12-25;
  vigilar que MOTIS siga publicando Barcelona tras esa fecha.
