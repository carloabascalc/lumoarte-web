/**
 * Aviso temporal que se muestra arriba del Nav en todas las páginas.
 *
 * Fechas en hora de Cancún (UTC-05:00, sin horario de verano):
 * - Antes de `closesAt`: aviso de "haz tu pedido esta semana".
 * - Entre `closesAt` y `endsAt`: aviso de "estamos de vacaciones".
 * - Desde `endsAt`: el aviso desaparece solo (lo quita un script en el
 *   navegador, y cualquier build posterior ya no lo genera).
 *
 * Para un aviso nuevo, cambia las fechas y los textos. `short` es la versión
 * para celular (máximo dos líneas a 320px de ancho).
 */
export const NOTICE = {
  closesAt: "2026-12-19T00:00:00-05:00",
  endsAt: "2027-01-03T00:00:00-05:00",
  /** Days closed, for the JSON-LD specialOpeningHoursSpecification (inclusive). */
  closedFrom: "2026-12-19",
  closedThrough: "2027-01-02",
  before: {
    full: "Cerramos por vacaciones el 18 de diciembre y volvemos el 3 de enero. Haz tu pedido esta semana para recibirlo antes del cierre.",
    short: "Cerramos el 18 de diciembre y volvemos el 3 de enero. Haz tu pedido esta semana.",
  },
  during: {
    full: "Estamos de vacaciones y volvemos el 3 de enero. Las cotizaciones que nos mandes estos días las respondemos entre el 3 y el 5 de enero.",
    short: "Volvemos el 3 de enero. Respondemos cotizaciones entre el 3 y el 5.",
  },
} as const;
