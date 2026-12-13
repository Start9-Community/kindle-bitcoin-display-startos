import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.4.0:0',
  releaseNotes: {
    en_US:
      'Updates to 1.4.0: quotes use the Tor service by default. If Tor is unavailable, the display still updates from Mempool without a quote. To fetch quotes directly, turn Tor routing off in Configure. Full upstream changes: https://github.com/dennisreimann/kindle-display/compare/v1.3.0...v1.4.0',
    es_ES:
      'Actualiza a 1.4.0: las citas se obtienen por defecto a través del servicio Tor. Si Tor no está disponible, la pantalla se actualiza con datos de Mempool, pero sin cita. Para obtener citas directamente, desactiva el enrutamiento por Tor en Configurar. Todos los cambios del proyecto original: https://github.com/dennisreimann/kindle-display/compare/v1.3.0...v1.4.0',
    de_DE:
      'Aktualisiert auf 1.4.0: Zitate werden standardmäßig über den Tor-Dienst abgerufen. Ist Tor nicht verfügbar, aktualisiert sich die Anzeige mit Mempool-Daten, aber ohne Zitat. Für direkte Abrufe die Tor-Weiterleitung unter Konfigurieren abschalten. Alle Änderungen des Originalprojekts: https://github.com/dennisreimann/kindle-display/compare/v1.3.0...v1.4.0',
    pl_PL:
      'Aktualizacja do 1.4.0: cytaty są domyślnie pobierane przez usługę Tor. Gdy Tor jest niedostępny, ekran aktualizuje się na podstawie danych z Mempool, ale bez cytatu. Aby pobierać cytaty bezpośrednio, wyłącz kierowanie przez Tora w konfiguracji. Pełna lista zmian projektu źródłowego: https://github.com/dennisreimann/kindle-display/compare/v1.3.0...v1.4.0',
    fr_FR:
      'Mise à jour vers 1.4.0 : les citations sont récupérées via le service Tor par défaut. Si Tor est indisponible, l’affichage se met à jour avec les données de Mempool, mais sans citation. Pour récupérer les citations directement, désactivez le routage via Tor dans Configurer. Tous les changements du projet original : https://github.com/dennisreimann/kindle-display/compare/v1.3.0...v1.4.0',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
