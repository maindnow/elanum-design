#!/bin/bash
# Beendet und löscht «ELANUM Hintergrund» samt Einstellungen.
if [ -z "${BASH_VERSION:-}" ]; then exec /bin/bash "$0" "$@"; fi
set -euo pipefail

[ "$(uname -s)" = "Darwin" ] || { echo "Dieses Skript läuft nur auf einem Mac." >&2; exit 1; }

kennung="ch.elanum.hintergrund"
ziel="$HOME/Applications/ELANUM Hintergrund.app"

pkill -x ElanumSand 2>/dev/null || true
for _ in 1 2 3 4 5 6 7 8 9 10; do
    pgrep -x ElanumSand >/dev/null 2>&1 || break
    sleep 0.3
done

if [ -d "$ziel" ]; then
    gefunden="$(/usr/libexec/PlistBuddy -c 'Print :CFBundleIdentifier' "$ziel/Contents/Info.plist" 2>/dev/null || true)"
    if [ "$gefunden" != "$kennung" ]; then
        echo "STOPP: $ziel ist nicht diese App. Nichts gelöscht." >&2
        exit 1
    fi
    # Anmeldeobjekt austragen, solange die App noch da ist.
    "$ziel/Contents/MacOS/ElanumSand" --abmelden || true
    rm -rf "$ziel"
fi

defaults delete "$kennung" >/dev/null 2>&1 || true
rm -rf "$HOME/Library/Caches/$kennung" \
    "$HOME/Library/WebKit/$kennung" \
    "$HOME/Library/HTTPStorages/$kennung"

echo "«ELANUM Hintergrund» ist entfernt."
