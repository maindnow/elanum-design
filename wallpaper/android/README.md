# ELANUM Sand für Android

Live-Hintergrund (Kotlin, ohne Compose, ohne Fremdbibliotheken). Shader und Logo kommen beim Bauen aus `../kern`.

Braucht Java 17 oder neuer und das Android SDK (Platform 36, Build-Tools 36.0.0), Pfad in `ANDROID_HOME`.

```bash
cd ~/elanum-design/wallpaper/android
./gradlew assembleDebug
```

Die APK liegt unter `app/build/outputs/apk/debug/`. Für eine signierte Release-APK vorher
`ELANUM_KEYSTORE`, `ELANUM_KEYSTORE_PASSWORT` und bei anderem Alias als `elanum` auch
`ELANUM_KEY_ALIAS` setzen, dann `./gradlew assembleRelease`. Der Schlüssel gehört nicht ins Repo.
