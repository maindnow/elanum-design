#!/bin/bash
# Baut «ELANUM Hintergrund.app» nach ~/Applications und startet sie.
if [ -z "${BASH_VERSION:-}" ]; then exec /bin/bash "$0" "$@"; fi
set -euo pipefail

abbruch() {
    printf '\nSTOPP: %s\n' "$1" >&2
    exit 1
}

[ "$(uname -s)" = "Darwin" ] || abbruch "Dieses Skript läuft nur auf einem Mac."

version="$(sw_vers -productVersion)"
[ "${version%%.*}" -ge 13 ] || abbruch "Es braucht macOS 13 oder neuer. Dieser Mac hat $version."

if ! xcode-select -p >/dev/null 2>&1 || ! xcrun --find swiftc >/dev/null 2>&1; then
    abbruch "Die Command Line Tools von Apple fehlen.
1. Diesen Befehl ausführen:  xcode-select --install
2. Im Fenster auf «Installieren» klicken und warten, bis es fertig ist.
3. Dieses Skript noch einmal ausführen."
fi

hier="$(cd "$(dirname "$0")" && pwd)"
seite="$hier/../kern/dist/wallpaper.html"
logo="$hier/../kern/logo.png"
[ -f "$seite" ] || abbruch "Der Inhalt fehlt: $seite"

name="ELANUM Hintergrund"
ziel="$HOME/Applications/$name.app"

arbeit="$(mktemp -d "${TMPDIR:-/tmp}/elanum-bau.XXXXXX")"
trap 'rm -rf "$arbeit"' EXIT
app="$arbeit/$name.app"
mkdir -p "$app/Contents/MacOS" "$app/Contents/Resources"

uebersetzen() {
    xcrun --sdk macosx swiftc -swift-version 5 -parse-as-library -O \
        -target "$1-apple-macos13.0" \
        -o "$arbeit/ElanumSand-$1" "$hier/ElanumHintergrund.swift"
}

# sysctl statt uname: uname meldet unter Rosetta auch auf Apple Silicon x86_64.
if [ "$(sysctl -n hw.optional.arm64 2>/dev/null || echo 0)" = "1" ]; then
    eigene="arm64"; andere="x86_64"
else
    eigene="x86_64"; andere="arm64"
fi

echo "Übersetze für diesen Mac ($eigene) ..."
uebersetzen "$eigene" || abbruch "Das Übersetzen ging nicht. Die Meldungen darüber zeigen den Grund.
Oft hilft: Systemeinstellungen > Allgemein > Softwareupdate, dann die Command Line Tools aktualisieren."

programm="$app/Contents/MacOS/ElanumSand"
echo "Übersetze zusätzlich für $andere ..."
if uebersetzen "$andere" 2>"$arbeit/andere.log" \
    && lipo -create -output "$programm" "$arbeit/ElanumSand-$eigene" "$arbeit/ElanumSand-$andere"; then
    echo "Die App läuft auf Apple Silicon und Intel."
else
    echo "Hinweis: $andere ging nicht. Die App läuft nur auf diesem Typ ($eigene)."
    cp "$arbeit/ElanumSand-$eigene" "$programm"
fi

cp "$hier/Info.plist" "$app/Contents/Info.plist"
cp "$seite" "$app/Contents/Resources/wallpaper.html"

# App-Symbol aus dem Logo. Geht es nicht, wird ohne Symbol weitergebaut.
symbol_bauen() {
    local satz="$arbeit/AppIcon.iconset" quadrat="$arbeit/quadrat.png" breite hoehe kante g
    mkdir -p "$satz"
    breite="$(sips -g pixelWidth "$logo" | awk '/pixelWidth/ {print $2}')"
    hoehe="$(sips -g pixelHeight "$logo" | awk '/pixelHeight/ {print $2}')"
    kante="$breite"
    if [ "$hoehe" -gt "$kante" ]; then kante="$hoehe"; fi
    sips -s format png --padToHeightWidth "$kante" "$kante" "$logo" --out "$quadrat" >/dev/null || return 1
    for g in 16 32 128 256 512; do
        sips -z "$g" "$g" "$quadrat" --out "$satz/icon_${g}x${g}.png" >/dev/null || return 1
        sips -z "$((g * 2))" "$((g * 2))" "$quadrat" --out "$satz/icon_${g}x${g}@2x.png" >/dev/null || return 1
    done
    iconutil -c icns "$satz" -o "$app/Contents/Resources/AppIcon.icns"
}
if [ -f "$logo" ]; then
    symbol_bauen || echo "Hinweis: Das App-Symbol liess sich nicht erzeugen."
else
    echo "Hinweis: $logo fehlt, die App bekommt kein eigenes Symbol."
fi

xattr -cr "$app"
codesign --force --sign - "$app" || abbruch "Die Signatur ging nicht."

# Alte Version beenden. Erst jetzt, damit sie bei einem Baufehler weiterläuft.
if pkill -x ElanumSand 2>/dev/null; then
    for _ in 1 2 3 4 5 6 7 8 9 10; do
        pgrep -x ElanumSand >/dev/null 2>&1 || break
        sleep 0.3
    done
fi

mkdir -p "$HOME/Applications"
rm -rf "$ziel"
ditto "$app" "$ziel"
open "$ziel"

printf '\nFertig. «%s» läuft.\nOben rechts in der Menüleiste ist das Wellen-Symbol: dort stellst du alles ein.\nDie App liegt hier: %s\n' "$name" "$ziel"
