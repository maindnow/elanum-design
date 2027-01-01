// ELANUM Hintergrund: zeigt wallpaper.html als Schreibtisch-Hintergrund.
// Gebaut wird mit bauen.sh (swiftc, ohne Xcode-Projekt), ab macOS 13.

import AppKit
import ServiceManagement
import WebKit

@main
struct Start {
    @MainActor static func main() {
        // entfernen.sh ruft die App so auf, damit kein Anmeldeobjekt zurückbleibt.
        if CommandLine.arguments.contains("--abmelden") {
            try? SMAppService.mainApp.unregister()
            return
        }
        let app = NSApplication.shared
        let programm = Programm()
        app.delegate = programm // delegate ist weak
        app.setActivationPolicy(.accessory)
        withExtendedLifetime(programm) { app.run() }
    }
}

// MARK: - Einstellungen

enum Schluessel {
    static let sand = "sand"             // 0 Wellen, 1 Farbsand
    static let aufart = "aufart"         // 0 Aus Kreisen, 1 Aus dem Sand, 2 Lichtspur
    static let helligkeit = "helligkeit" // 0 Automatisch, 1 Hell, 2 Dunkel
    static let intensitaet = "intensitaet" // 0 bis 100
    static let angehalten = "angehalten"
}

/// Was an window.ElanumSand.set() geht.
struct Zustand {
    var stil = 1
    var aufart = 0
    var ton = 0
    var intensitaet = 50
    var fps = 30
    var pausiert = false
    var ruhig = false // Standbild mit fertigem Logo

    /// Mit «aufbau» spielt die Seite danach den Logo-Aufbau von vorn.
    func javaScript(aufbau: Bool) -> String {
        let staerke = String(format: "%.2f", Double(intensitaet) / 100)
        let werte = "{style:\(stil),aufart:\(aufart),ton:\(ton),intensity:\(staerke),fps:\(fps),paused:\(pausiert),ruhig:\(ruhig)}"
        let dazu = aufbau ? ", window.ElanumSand.aufbau()" : ""
        return "window.ElanumSand ? (window.ElanumSand.set(\(werte))\(dazu), true) : false"
    }
}

// MARK: - Eine Fläche je Bildschirm

@MainActor
final class Flaeche: NSObject, WKNavigationDelegate {
    let fenster: NSWindow
    var verdeckt = false
    private let web: WKWebView
    private let seite: URL
    private var zustand: Zustand

    init(rahmen: NSRect, seite: URL, zustand: Zustand) {
        self.seite = seite
        self.zustand = zustand

        fenster = NSWindow(contentRect: rahmen, styleMask: .borderless, backing: .buffered, defer: false)
        fenster.isReleasedWhenClosed = false // sonst gibt close() das Fenster unter ARC doppelt frei
        fenster.level = NSWindow.Level(rawValue: Int(CGWindowLevelForKey(.desktopWindow)))
        fenster.collectionBehavior = [.canJoinAllSpaces, .stationary, .ignoresCycle]
        fenster.ignoresMouseEvents = true
        fenster.hasShadow = false
        fenster.canHide = false // «Andere ausblenden» darf den Hintergrund nicht treffen
        fenster.animationBehavior = .none

        let konfiguration = WKWebViewConfiguration()
        konfiguration.websiteDataStore = .nonPersistent()
        web = WKWebView(frame: NSRect(origin: .zero, size: rahmen.size), configuration: konfiguration)
        web.autoresizingMask = [.width, .height]

        super.init()

        web.navigationDelegate = self
        fenster.contentView = web
        fenster.setFrame(rahmen, display: false)
        faerben()
        laden()
        fenster.orderFront(nil)
    }

    func setze(_ neu: Zustand, aufbau: Bool) {
        zustand = neu
        faerben()
        sende(aufbau: aufbau)
    }

    func schliessen() {
        web.navigationDelegate = nil
        web.stopLoading()
        fenster.orderOut(nil)
        fenster.contentView = nil
        fenster.close()
    }

    /// Grundfarbe, bis die Seite gezeichnet hat (kein weisses Aufblitzen).
    private func faerben() {
        let farbe = zustand.ton == 0
            ? NSColor(srgbRed: 0xF5 / 255.0, green: 0xE7 / 255.0, blue: 0xCD / 255.0, alpha: 1)
            : NSColor(srgbRed: 0x16 / 255.0, green: 0x36 / 255.0, blue: 0x3B / 255.0, alpha: 1)
        fenster.backgroundColor = farbe
        web.underPageBackgroundColor = farbe
    }

    private func laden() {
        web.loadFileURL(seite, allowingReadAccessTo: seite.deletingLastPathComponent())
    }

    /// Ist window.ElanumSand noch nicht da, folgt bis zu 20-mal ein neuer Versuch.
    /// Neue Versuche rufen aufbau() nicht: eine ladende Seite spielt den Aufbau selbst.
    private func sende(aufbau: Bool = false, versuch: Int = 0) {
        web.evaluateJavaScript(zustand.javaScript(aufbau: aufbau)) { [weak self] ergebnis, _ in
            if (ergebnis as? Bool) == true || versuch >= 20 { return }
            Task { @MainActor [weak self] in
                try? await Task.sleep(nanoseconds: 500_000_000)
                self?.sende(versuch: versuch + 1)
            }
        }
    }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        sende()
    }

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        // Kurz warten, damit ein wiederholter Absturz keine Endlosschleife ohne Pause wird.
        Task { @MainActor [weak self] in
            try? await Task.sleep(nanoseconds: 1_000_000_000)
            self?.laden()
        }
    }
}

// MARK: - Programm

@MainActor
final class Programm: NSObject, NSApplicationDelegate, NSMenuDelegate {
    private let werte = UserDefaults.standard
    private var flaechen: [Flaeche] = []
    private var rahmen: [NSRect] = []

    private var symbol: NSStatusItem?
    private var sandPunkte: [NSMenuItem] = []
    private var aufartPunkte: [NSMenuItem] = []
    private var abspielPunkt = NSMenuItem()
    private var helligkeitPunkte: [NSMenuItem] = []
    private var pausePunkt = NSMenuItem()
    private var anmeldePunkt = NSMenuItem()
    private let intensitaetText = NSTextField(labelWithString: "")
    private let regler = NSSlider()

    private var bildschirmSchlaeft = false
    private var rechnerSchlaeft = false
    private var gesperrt = false
    private var sitzungInaktiv = false

    private var letzterAufbau = Date.distantPast

    private var erscheinung: NSKeyValueObservation?
    private var wachhalter: NSObjectProtocol?

    func applicationDidFinishLaunching(_ notification: Notification) {
        werte.register(defaults: [
            Schluessel.sand: 1,
            Schluessel.aufart: 0,
            Schluessel.helligkeit: 0,
            Schluessel.intensitaet: 50,
            Schluessel.angehalten: false
        ])
        menueBauen()
        beobachten()
        flaechenBauen()
    }

    // MARK: Flächen

    private var seite: URL? {
        Bundle.main.url(forResource: "wallpaper", withExtension: "html")
    }

    private func flaechenBauen() {
        guard let seite else {
            melden("Die Datei wallpaper.html fehlt in der App.", "Bitte bauen.sh erneut ausführen.")
            NSApp.terminate(nil)
            return
        }
        flaechen.forEach { $0.schliessen() }
        rahmen = NSScreen.screens.map({ $0.frame })
        let grund = zustand()
        flaechen = rahmen.map { Flaeche(rahmen: $0, seite: seite, zustand: grund) }
        anwenden()
        letzterAufbau = Date() // neu geladene Seiten spielen den Aufbau selbst
    }

    /// Gespeicherter Wert, auf 0 bis «bis» begrenzt.
    private func wert(_ schluessel: String, bis: Int) -> Int {
        min(bis, max(0, werte.integer(forKey: schluessel)))
    }

    /// «Anhalten» oder «Bewegung reduzieren»: dann steht das fertige Logo still.
    private var ruhig: Bool {
        werte.bool(forKey: Schluessel.angehalten)
            || NSWorkspace.shared.accessibilityDisplayShouldReduceMotion
    }

    private func zustand() -> Zustand {
        var z = Zustand()
        z.stil = wert(Schluessel.sand, bis: 1)
        z.aufart = wert(Schluessel.aufart, bis: 2)
        z.intensitaet = wert(Schluessel.intensitaet, bis: 100)
        switch wert(Schluessel.helligkeit, bis: 2) {
        case 1: z.ton = 0
        case 2: z.ton = 1
        default:
            z.ton = NSApp.effectiveAppearance.bestMatch(from: [.aqua, .darkAqua]) == .darkAqua ? 1 : 0
        }
        z.fps = ProcessInfo.processInfo.isLowPowerModeEnabled ? 15 : 30
        z.ruhig = ruhig
        z.pausiert = z.ruhig || bildschirmSchlaeft || rechnerSchlaeft || gesperrt || sitzungInaktiv
        return z
    }

    private func anwenden(aufbau: Bool = false) {
        let grund = zustand()
        var bewegt = false
        for flaeche in flaechen {
            var z = grund
            z.pausiert = z.pausiert || flaeche.verdeckt
            bewegt = bewegt || !z.pausiert
            flaeche.setze(z, aufbau: aufbau)
        }
        if aufbau { letzterAufbau = Date() }
        appNap(verhindern: bewegt)
    }

    // MARK: Logo-Aufbau

    /// Aufwachen und Entsperren melden mehrere Ereignisse kurz nacheinander.
    /// Das erste, nach dem nichts mehr anhält, spielt sofort, weitere innert 5 s nicht.
    /// So steht vorher nicht erst das fertige Logo da.
    private func aufbauNachEreignis() {
        // set() mit paused:false geht aufbau() voraus. Eine nur verdeckte Fläche
        // spielt den Aufbau, sobald sie sichtbar wird.
        let darf = !zustand().pausiert && Date().timeIntervalSince(letzterAufbau) > 5
        anwenden(aufbau: darf)
    }

    // MARK: Beobachten

    private func beobachten() {
        let zentrale = NotificationCenter.default
        zentrale.addObserver(self, selector: #selector(bildschirmeGeaendert),
                             name: NSApplication.didChangeScreenParametersNotification, object: nil)
        zentrale.addObserver(self, selector: #selector(verdeckungGeaendert(_:)),
                             name: NSWindow.didChangeOcclusionStateNotification, object: nil)
        zentrale.addObserver(self, selector: #selector(stromGeaendert),
                             name: .NSProcessInfoPowerStateDidChange, object: nil)

        let arbeitsplatz = NSWorkspace.shared.notificationCenter
        let ereignisse: [(NSNotification.Name, Selector)] = [
            (NSWorkspace.screensDidSleepNotification, #selector(bildschirmAus)),
            (NSWorkspace.screensDidWakeNotification, #selector(bildschirmAn)),
            (NSWorkspace.willSleepNotification, #selector(rechnerAus)),
            (NSWorkspace.didWakeNotification, #selector(rechnerAn)),
            (NSWorkspace.sessionDidResignActiveNotification, #selector(sitzungAus)),
            (NSWorkspace.sessionDidBecomeActiveNotification, #selector(sitzungAn)),
            (NSWorkspace.accessibilityDisplayOptionsDidChangeNotification, #selector(bedienhilfeGeaendert))
        ]
        for (name, ziel) in ereignisse {
            arbeitsplatz.addObserver(self, selector: ziel, name: name, object: nil)
        }

        // deliverImmediately: eine App im Hintergrund bekäme die Meldungen sonst verspätet.
        let verteilt = DistributedNotificationCenter.default()
        verteilt.addObserver(self, selector: #selector(gesperrtWorden),
                             name: NSNotification.Name("com.apple.screenIsLocked"), object: nil,
                             suspensionBehavior: .deliverImmediately)
        verteilt.addObserver(self, selector: #selector(entsperrtWorden),
                             name: NSNotification.Name("com.apple.screenIsUnlocked"), object: nil,
                             suspensionBehavior: .deliverImmediately)

        erscheinung = NSApp.observe(\.effectiveAppearance) { [weak self] _, _ in
            Task { @MainActor [weak self] in self?.anwenden() }
        }
    }

    @objc private func bildschirmeGeaendert() {
        // Die Meldung kommt auch ohne echte Änderung, dann bleibt alles stehen.
        if NSScreen.screens.map({ $0.frame }) != rahmen { flaechenBauen() }
    }

    @objc private func verdeckungGeaendert(_ meldung: Notification) {
        guard let fenster = meldung.object as? NSWindow,
              let flaeche = flaechen.first(where: { $0.fenster === fenster }) else { return }
        flaeche.verdeckt = !fenster.occlusionState.contains(.visible)
        anwenden()
    }

    // Kommt nicht zwingend auf dem Hauptthread an.
    @objc private nonisolated func stromGeaendert() {
        Task { @MainActor [weak self] in self?.anwenden() }
    }

    @objc private func bildschirmAus() { bildschirmSchlaeft = true; anwenden() }
    @objc private func bildschirmAn() {
        bildschirmSchlaeft = false
        aufbauNachEreignis()
    }
    @objc private func rechnerAus() { rechnerSchlaeft = true; anwenden() }
    @objc private func rechnerAn() {
        rechnerSchlaeft = false
        bildschirmSchlaeft = false
        aufbauNachEreignis()
    }
    @objc private func sitzungAus() { sitzungInaktiv = true; anwenden() }
    @objc private func sitzungAn() { sitzungInaktiv = false; anwenden() }
    @objc private func gesperrtWorden() {
        gesperrt = true
        letzterAufbau = .distantPast // nach dem Entsperren sicher wieder abspielen
        anwenden()
    }
    @objc private func entsperrtWorden() {
        gesperrt = false
        aufbauNachEreignis()
    }
    @objc private func bedienhilfeGeaendert() { anwenden() }

    // MARK: Menü

    private func menueBauen() {
        let eintrag = NSStatusBar.system.statusItem(withLength: NSStatusItem.squareLength)
        if let bild = NSImage(systemSymbolName: "water.waves", accessibilityDescription: "ELANUM Hintergrund") {
            eintrag.button?.image = bild
        } else {
            eintrag.button?.title = "E"
        }
        eintrag.button?.toolTip = "ELANUM Hintergrund"

        let menue = NSMenu()
        menue.delegate = self
        menue.autoenablesItems = false // «Aufbau abspielen» wird selbst gesperrt

        sandPunkte = untermenue(in: menue, titel: "Sand",
                                namen: ["Wellen", "Farbsand"], aktion: #selector(sandWaehlen(_:)))
        aufartPunkte = untermenue(in: menue, titel: "Logo-Aufbau",
                                  namen: ["Aus Kreisen", "Aus dem Sand", "Lichtspur"], aktion: #selector(aufartWaehlen(_:)))
        helligkeitPunkte = untermenue(in: menue, titel: "Helligkeit",
                                      namen: ["Automatisch", "Hell", "Dunkel"], aktion: #selector(helligkeitWaehlen(_:)))
        abspielPunkt = punkt("Aufbau abspielen", #selector(aufbauAbspielen))
        menue.addItem(abspielPunkt)

        menue.addItem(.separator())
        menue.addItem(reglerPunkt())
        menue.addItem(.separator())

        pausePunkt = punkt("Anhalten", #selector(pauseUmschalten))
        menue.addItem(pausePunkt)
        anmeldePunkt = punkt("Beim Anmelden starten", #selector(anmeldenUmschalten))
        menue.addItem(anmeldePunkt)
        menue.addItem(.separator())
        menue.addItem(punkt("Beenden", #selector(beenden)))

        eintrag.menu = menue
        symbol = eintrag
    }

    private func punkt(_ titel: String, _ aktion: Selector) -> NSMenuItem {
        let p = NSMenuItem(title: titel, action: aktion, keyEquivalent: "")
        p.target = self
        return p
    }

    private func untermenue(in menue: NSMenu, titel: String, namen: [String], aktion: Selector) -> [NSMenuItem] {
        let kopf = NSMenuItem(title: titel, action: nil, keyEquivalent: "")
        let unten = NSMenu(title: titel)
        let punkte = namen.enumerated().map { nummer, name -> NSMenuItem in
            let p = punkt(name, aktion)
            p.tag = nummer
            unten.addItem(p)
            return p
        }
        kopf.submenu = unten
        menue.addItem(kopf)
        return punkte
    }

    private func reglerPunkt() -> NSMenuItem {
        let flaeche = NSView(frame: NSRect(x: 0, y: 0, width: 220, height: 50))
        intensitaetText.frame = NSRect(x: 14, y: 28, width: 192, height: 18)
        intensitaetText.font = .menuFont(ofSize: 0)
        regler.frame = NSRect(x: 14, y: 4, width: 192, height: 22)
        regler.minValue = 0
        regler.maxValue = 100
        regler.isContinuous = true
        regler.target = self
        regler.action = #selector(intensitaetZiehen)
        regler.setAccessibilityLabel("Intensität")
        flaeche.addSubview(intensitaetText)
        flaeche.addSubview(regler)
        let p = NSMenuItem()
        p.view = flaeche
        return p
    }

    func menuNeedsUpdate(_ menu: NSMenu) {
        haken(sandPunkte, wert(Schluessel.sand, bis: 1))
        haken(aufartPunkte, wert(Schluessel.aufart, bis: 2))
        haken(helligkeitPunkte, wert(Schluessel.helligkeit, bis: 2))
        abspielPunkt.isEnabled = !ruhig
        let staerke = wert(Schluessel.intensitaet, bis: 100)
        regler.integerValue = staerke
        intensitaetText.stringValue = "Intensität: \(staerke)"
        pausePunkt.title = werte.bool(forKey: Schluessel.angehalten) ? "Fortsetzen" : "Anhalten"
        switch SMAppService.mainApp.status {
        case .enabled: anmeldePunkt.state = .on
        case .requiresApproval: anmeldePunkt.state = .mixed
        default: anmeldePunkt.state = .off
        }
    }

    private func haken(_ punkte: [NSMenuItem], _ gewaehlt: Int) {
        for p in punkte { p.state = p.tag == gewaehlt ? .on : .off }
    }

    // MARK: Aktionen

    private func merken(_ wert: Int, _ schluessel: String) {
        werte.set(wert, forKey: schluessel)
        anwenden()
    }

    @objc private func sandWaehlen(_ p: NSMenuItem) { merken(p.tag, Schluessel.sand) }

    @objc private func aufartWaehlen(_ p: NSMenuItem) {
        werte.set(p.tag, forKey: Schluessel.aufart)
        aufbauAbspielen()
    }

    @objc private func aufbauAbspielen() {
        // Im Standbild nur die Wahl übernehmen, nichts abspielen.
        anwenden(aufbau: !ruhig)
    }
    @objc private func helligkeitWaehlen(_ p: NSMenuItem) { merken(p.tag, Schluessel.helligkeit) }

    @objc private func intensitaetZiehen() {
        let staerke = Int(regler.doubleValue.rounded())
        intensitaetText.stringValue = "Intensität: \(staerke)"
        merken(staerke, Schluessel.intensitaet)
    }

    @objc private func pauseUmschalten() {
        werte.set(!werte.bool(forKey: Schluessel.angehalten), forKey: Schluessel.angehalten)
        anwenden()
    }

    @objc private func anmeldenUmschalten() {
        let dienst = SMAppService.mainApp
        do {
            switch dienst.status {
            case .enabled:
                try dienst.unregister()
            case .requiresApproval:
                SMAppService.openSystemSettingsLoginItems()
            default:
                try dienst.register()
            }
        } catch {
            if dienst.status == .requiresApproval {
                SMAppService.openSystemSettingsLoginItems()
            } else {
                melden("«Beim Anmelden starten» liess sich nicht ändern.", error.localizedDescription)
            }
        }
    }

    @objc private func beenden() { NSApp.terminate(nil) }

    private func melden(_ titel: String, _ text: String) {
        NSApp.activate(ignoringOtherApps: true)
        let hinweis = NSAlert()
        hinweis.messageText = titel
        hinweis.informativeText = text
        hinweis.runModal()
    }
}
