import type { Idioma } from '../idiomas/tipos';

export const rotulosInclinacao: Record<Idioma, { controle: string; retrato: string; aguardando: string; indisponivel: string }> = {
  pt: { controle: 'Movimento por inclinação', retrato: 'Ativar movimento por inclinação', aguardando: 'Aguardando o sensor…', indisponivel: 'Inclinação indisponível. A rolagem continua ativa.' },
  en: { controle: 'Tilt motion', retrato: 'Enable tilt motion', aguardando: 'Waiting for the sensor…', indisponivel: 'Tilt is unavailable. Scroll motion is still active.' },
  es: { controle: 'Movimiento por inclinación', retrato: 'Activar el movimiento por inclinación', aguardando: 'Esperando al sensor…', indisponivel: 'Inclinación no disponible. El movimiento al desplazarte sigue activo.' },
  fr: { controle: 'Mouvement par inclinaison', retrato: 'Activer le mouvement par inclinaison', aguardando: 'En attente du capteur…', indisponivel: 'Inclinaison indisponible. Le mouvement au défilement reste actif.' },
  de: { controle: 'Bewegung durch Neigen', retrato: 'Bewegung durch Neigen aktivieren', aguardando: 'Warten auf den Sensor…', indisponivel: 'Neigung nicht verfügbar. Die Bewegung beim Scrollen bleibt aktiv.' },
};
