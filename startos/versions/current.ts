import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.4.0:0',
  releaseNotes: {
    en_US:
      "Updates to 1.4.0: requests to public services (the mempool.space fallback and bitcoin-quotes.com) are routed through your server's Tor SOCKS proxy by default, with a new toggle in Configure to turn the routing off; local Mempool connections stay direct, and a routing failure never falls back to a direct connection. Full upstream changes: https://github.com/dennisreimann/kindle-display/compare/v1.3.0...v1.4.0",
    es_ES:
      'Actualiza a 1.4.0: las solicitudes a servicios públicos (el respaldo de mempool.space y bitcoin-quotes.com) se dirigen por defecto a través del proxy SOCKS de Tor de tu servidor, con un nuevo interruptor en Configurar para desactivar el enrutamiento; las conexiones locales a Mempool siguen siendo directas y un fallo de enrutamiento nunca recurre a una conexión directa. Todos los cambios del proyecto original: https://github.com/dennisreimann/kindle-display/compare/v1.3.0...v1.4.0',
    de_DE:
      'Aktualisiert auf 1.4.0: Anfragen an öffentliche Dienste (der mempool.space-Fallback und bitcoin-quotes.com) werden standardmäßig durch den Tor-SOCKS-Proxy deines Servers geleitet, mit einem neuen Schalter in Konfigurieren zum Abschalten der Weiterleitung; lokale Mempool-Verbindungen bleiben direkt, und ein Fehlschlag der Weiterleitung fällt nie auf eine direkte Verbindung zurück. Alle Änderungen des Originalprojekts: https://github.com/dennisreimann/kindle-display/compare/v1.3.0...v1.4.0',
    pl_PL:
      'Aktualizacja do 1.4.0: żądania do usług publicznych (fallback mempool.space i bitcoin-quotes.com) są domyślnie kierowane przez proxy SOCKS Tora na twoim serwerze, z nowym przełącznikiem w konfiguracji do wyłączania routingu; połączenia z lokalnym Mempool pozostają bezpośrednie, a awaria routingu nigdy nie powoduje powrotu do połączenia bezpośredniego. Pełna lista zmian projektu źródłowego: https://github.com/dennisreimann/kindle-display/compare/v1.3.0...v1.4.0',
    fr_FR:
      'Mise à jour vers 1.4.0 : les requêtes vers les services publics (le repli mempool.space et bitcoin-quotes.com) sont acheminées par défaut via le proxy SOCKS Tor de votre serveur, avec un nouvel interrupteur dans Configurer pour désactiver le routage ; les connexions Mempool locales restent directes, et un échec de routage ne retombe jamais sur une connexion directe. Tous les changements du projet original : https://github.com/dennisreimann/kindle-display/compare/v1.3.0...v1.4.0',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
