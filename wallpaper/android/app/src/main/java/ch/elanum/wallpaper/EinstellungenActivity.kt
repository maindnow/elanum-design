package ch.elanum.wallpaper

import android.annotation.SuppressLint
import android.app.Activity
import android.app.WallpaperManager
import android.content.ActivityNotFoundException
import android.content.ComponentName
import android.content.Intent
import android.content.res.ColorStateList
import android.content.res.Configuration
import android.graphics.Outline
import android.graphics.SurfaceTexture
import android.graphics.Typeface
import android.graphics.drawable.ClipDrawable
import android.graphics.drawable.Drawable
import android.graphics.drawable.GradientDrawable
import android.graphics.drawable.LayerDrawable
import android.graphics.drawable.RippleDrawable
import android.graphics.drawable.StateListDrawable
import android.os.Build
import android.os.Bundle
import android.view.Gravity
import android.view.MotionEvent
import android.view.TextureView
import android.view.View
import android.view.ViewGroup.LayoutParams.MATCH_PARENT
import android.view.ViewGroup.LayoutParams.WRAP_CONTENT
import android.view.ViewOutlineProvider
import android.view.WindowInsets
import android.view.WindowManager
import android.widget.LinearLayout
import android.widget.RadioButton
import android.widget.RadioGroup
import android.widget.ScrollView
import android.widget.SeekBar
import android.widget.TextView
import android.widget.Toast
import kotlin.math.roundToInt

/** Einstellungen mit Live-Vorschau. Jede Änderung wird sofort gespeichert. */
class EinstellungenActivity : Activity() {
    private val speicher by lazy { Einstellungen.speicher(this) }
    private lateinit var leinwand: Leinwand
    private lateinit var regie: Regie
    private lateinit var reglerX: SeekBar
    private lateinit var reglerY: SeekBar

    private val alsKnopf = object : View.AccessibilityDelegate() {
        override fun onInitializeAccessibilityNodeInfo(
            host: View, info: android.view.accessibility.AccessibilityNodeInfo,
        ) {
            super.onInitializeAccessibilityNodeInfo(host, info)
            info.className = "android.widget.Button"
        }
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        leinwand = Leinwand(assets)
        regie = Regie(this) { leinwand.zustandSetzen(it) }
        setContentView(aufbauen())
        regie.start()
    }

    override fun onStart() {
        super.onStart()
        regie.melden()
        leinwand.sichtbarkeit(true)
    }

    override fun onStop() {
        leinwand.sichtbarkeit(false)
        super.onStop()
    }

    override fun onDestroy() {
        regie.stopp()
        leinwand.beenden()
        super.onDestroy()
    }

    private fun aufbauen(): View {
        val quer = resources.configuration.orientation == Configuration.ORIENTATION_LANDSCAPE

        val wahl = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(20), dp(4), dp(20), dp(8))
        }
        auswahl(wahl, R.string.stil, Einstellungen.STIL, STIL_FARBSAND,
            listOf(R.string.stil_wellen to STIL_WELLEN, R.string.stil_farbsand to STIL_FARBSAND))
        // Jedes Antippen spielt den Aufbau in der Vorschau, auch auf der gewählten Art.
        auswahl(wahl, R.string.aufbau, Einstellungen.AUFART, AUF_SAND,
            listOf(
                R.string.aufbau_kreise to AUF_KREISE,
                R.string.aufbau_sand to AUF_SAND,
                R.string.aufbau_lichtspur to AUF_LICHTSPUR,
            )) { leinwand.aufbauStarten() }
        auswahl(wahl, R.string.helligkeit, Einstellungen.HELLIGKEIT, HELL_AUTO,
            listOf(
                R.string.helligkeit_auto to HELL_AUTO,
                R.string.helligkeit_hell to HELL_IMMER,
                R.string.helligkeit_dunkel to DUNKEL_IMMER,
            ))
        regler(wahl, R.string.intensitaet, Einstellungen.INTENSITAET, Einstellungen.INTENSITAET_START)
        platz(wahl)

        val knopf = text(getString(R.string.setzen), 17f, R.color.auf_knopf, R.font.albert_sans_600).apply {
            gravity = Gravity.CENTER
            minHeight = dp(56)
            setPadding(dp(16), dp(12), dp(16), dp(12))
            background = welle(form(farbe(R.color.knopf), 16))
            isClickable = true
            isFocusable = true
            accessibilityDelegate = alsKnopf
            setOnClickListener { alsHintergrundSetzen() }
        }

        val liste = ScrollView(this).apply {
            isVerticalFadingEdgeEnabled = true
            setFadingEdgeLength(dp(24))
            addView(wahl)
        }
        val bedienung = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            addView(liste, LinearLayout.LayoutParams(MATCH_PARENT, 0, 1f))
            addView(knopf, LinearLayout.LayoutParams(MATCH_PARENT, WRAP_CONTENT).apply {
                setMargins(dp(20), dp(8), dp(20), dp(16))
            })
        }

        val kopf = text(getString(R.string.marke), 18f, R.color.schrift, R.font.albert_sans_500).apply {
            letterSpacing = 0.14f
            gravity = Gravity.CENTER
            setPadding(0, dp(8), 0, dp(8))
            if (Build.VERSION.SDK_INT >= 28) isAccessibilityHeading = true
        }

        // Die Vorschau ist ein verkleinertes Abbild des Bildschirms, Körnung inklusive.
        val (schirmB, schirmH) = bildschirm()
        val hoeheDp = resources.configuration.screenHeightDp
        val vorschauH = if (quer) dp((hoeheDp * 0.5f).toInt().coerceIn(140, 320))
        else dp((hoeheDp * 0.32f).toInt().coerceIn(180, 420))
        var vorschauB = (vorschauH.toLong() * schirmB / schirmH).toInt()
        var vorschauHoehe = vorschauH
        if (quer && vorschauB > dp(360)) {
            vorschauB = dp(360)
            vorschauHoehe = (vorschauB.toLong() * schirmH / schirmB).toInt()
        }
        val vorschau = vorschau(schirmB)
        ziehbar(vorschau)

        val wurzel = LinearLayout(this).apply {
            orientation = if (quer) LinearLayout.HORIZONTAL else LinearLayout.VERTICAL
            setBackgroundColor(farbe(R.color.grund))
        }
        val oben = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER_HORIZONTAL
            addView(kopf)
            addView(vorschau, LinearLayout.LayoutParams(vorschauB, vorschauHoehe).apply { bottomMargin = dp(12) })
        }
        if (quer) {
            oben.gravity = Gravity.CENTER
            oben.setPadding(dp(20), 0, 0, 0)
            wurzel.addView(oben, LinearLayout.LayoutParams(WRAP_CONTENT, MATCH_PARENT))
            wurzel.addView(bedienung, LinearLayout.LayoutParams(0, MATCH_PARENT, 1f))
        } else {
            wurzel.addView(oben, LinearLayout.LayoutParams(MATCH_PARENT, WRAP_CONTENT))
            wurzel.addView(bedienung, LinearLayout.LayoutParams(MATCH_PARENT, 0, 1f))
        }
        raender(wurzel)
        return wurzel
    }

    /** Bis an den Rand zeichnen und die Systemleisten als Innenabstand nehmen. */
    private fun raender(wurzel: View) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.R) return
        window.setDecorFitsSystemWindows(false)
        wurzel.setOnApplyWindowInsetsListener { v, insets ->
            val r = insets.getInsets(WindowInsets.Type.systemBars() or WindowInsets.Type.displayCutout())
            v.setPadding(r.left, r.top, r.right, r.bottom)
            WindowInsets.CONSUMED
        }
    }

    private fun bildschirm(): Pair<Int, Int> =
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            val b = getSystemService(WindowManager::class.java).maximumWindowMetrics.bounds
            b.width() to b.height()
        } else {
            val m = android.util.DisplayMetrics()
            @Suppress("DEPRECATION")
            windowManager.defaultDisplay.getRealMetrics(m)
            m.widthPixels to m.heightPixels
        }

    private fun vorschau(schirmBreite: Int) = TextureView(this).apply {
        contentDescription = getString(R.string.vorschau)
        importantForAccessibility = View.IMPORTANT_FOR_ACCESSIBILITY_YES
        clipToOutline = true
        outlineProvider = object : ViewOutlineProvider() {
            override fun getOutline(view: View, outline: Outline) =
                outline.setRoundRect(0, 0, view.width, view.height, dp(28).toFloat())
        }
        surfaceTextureListener = object : TextureView.SurfaceTextureListener {
            override fun onSurfaceTextureAvailable(s: SurfaceTexture, b: Int, h: Int) = setzen(s, b, h)
            override fun onSurfaceTextureSizeChanged(s: SurfaceTexture, b: Int, h: Int) = setzen(s, b, h)
            override fun onSurfaceTextureUpdated(s: SurfaceTexture) = Unit
            override fun onSurfaceTextureDestroyed(s: SurfaceTexture): Boolean {
                leinwand.flaecheWeg()
                return true
            }

            private fun setzen(s: SurfaceTexture, b: Int, h: Int) =
                leinwand.flaecheSetzen(s, b, h, resources.displayMetrics.density * b / schirmBreite)
        }
    }

    /** Beschriftete Auswahl, eine von mehreren. RadioGroup liefert die Zugänglichkeit mit. */
    private fun auswahl(
        ziel: LinearLayout,
        titel: Int,
        schluessel: String,
        start: Int,
        eintraege: List<Pair<Int, Int>>,
        beimTippen: () -> Unit = {},
    ) {
        val block = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
        block.addView(beschriftung(getString(titel)))
        val gruppe = RadioGroup(this).apply {
            orientation = RadioGroup.HORIZONTAL
            background = form(farbe(R.color.mulde), 16)
            setPadding(dp(4), dp(4), dp(4), dp(4))
            contentDescription = getString(titel)
        }
        val gewaehlt = speicher.getInt(schluessel, start)
        val knoepfe = eintraege.map { (name, wert) ->
            RadioButton(this).apply {
                id = View.generateViewId()
                tag = wert
                text = getString(name)
                textSize = 15f
                typeface = schrift(R.font.albert_sans_500)
                maxLines = 2
                gravity = Gravity.CENTER
                buttonDrawable = null
                minHeight = dp(48)
                setPadding(dp(4), dp(4), dp(4), dp(4))
                setTextColor(ColorStateList(
                    arrayOf(intArrayOf(android.R.attr.state_checked), intArrayOf()),
                    intArrayOf(farbe(R.color.auf_auswahl), farbe(R.color.schrift2)),
                ))
                background = welle(StateListDrawable().apply {
                    addState(intArrayOf(android.R.attr.state_checked), form(farbe(R.color.auswahl), 12))
                    addState(intArrayOf(), form(0, 12))
                })
                // Läuft nach dem Wechsel der Auswahl, der neue Wert ist dann gespeichert.
                setOnClickListener { beimTippen() }
                gruppe.addView(this, RadioGroup.LayoutParams(0, MATCH_PARENT, 1f))
            }
        }
        (knoepfe.firstOrNull { it.tag == gewaehlt } ?: knoepfe.first()).let { gruppe.check(it.id) }
        gruppe.setOnCheckedChangeListener { g, id ->
            val wert = g.findViewById<View>(id).tag as Int
            speicher.edit().putInt(schluessel, wert).apply()
        }
        block.addView(gruppe, LinearLayout.LayoutParams(MATCH_PARENT, WRAP_CONTENT))
        ziel.addView(block)
    }

    /** Regler in Prozent. Der Wert wird bei jeder Bewegung gespeichert. */
    private fun regler(
        ziel: LinearLayout, name: Int, schluessel: String, grundwert: Int, von: Int = 0, bis: Int = 100,
    ): SeekBar {
        val start = speicher.getInt(schluessel, grundwert).coerceIn(von, bis)
        val wert = text(getString(R.string.prozent, start), 15f, R.color.schrift2, R.font.albert_sans_500)
        val kopf = LinearLayout(this)
        val titel = beschriftung(getString(name))
        kopf.addView(titel, LinearLayout.LayoutParams(0, WRAP_CONTENT, 1f))
        wert.setPadding(0, dp(8), 0, dp(6))
        kopf.addView(wert)
        ziel.addView(kopf)

        val leiste = SeekBar(this).apply {
            id = View.generateViewId()
            min = von
            max = bis
            progress = start
            splitTrack = false
            progressDrawable = LayerDrawable(arrayOf<Drawable>(
                form(farbe(R.color.mulde), 4),
                ClipDrawable(form(farbe(R.color.spur), 4), Gravity.START, ClipDrawable.HORIZONTAL),
            )).apply {
                setId(0, android.R.id.background)
                setId(1, android.R.id.progress)
                for (i in 0..1) {
                    setLayerHeight(i, dp(8))
                    setLayerGravity(i, Gravity.CENTER_VERTICAL or Gravity.FILL_HORIZONTAL)
                }
            }
            thumb = GradientDrawable().apply {
                shape = GradientDrawable.OVAL
                setColor(farbe(R.color.auswahl))
                setStroke(dp(2), farbe(R.color.schrift))
                setSize(dp(28), dp(28))
            }
            setPadding(dp(14), 0, dp(14), 0)
            setOnSeekBarChangeListener(object : SeekBar.OnSeekBarChangeListener {
                override fun onProgressChanged(s: SeekBar, p: Int, vonHand: Boolean) {
                    wert.text = getString(R.string.prozent, p)
                    speicher.edit().putInt(schluessel, p).apply()
                }

                override fun onStartTrackingTouch(s: SeekBar) = Unit
                override fun onStopTrackingTouch(s: SeekBar) = Unit
            })
        }
        titel.labelFor = leiste.id
        ziel.addView(leiste, LinearLayout.LayoutParams(MATCH_PARENT, dp(48)))
        return leiste
    }

    /** Grösse und Platz des Logos, auch über die Regler bedienbar. */
    private fun platz(ziel: LinearLayout) {
        val groesse = regler(
            ziel, R.string.groesse, Einstellungen.GROESSE, Einstellungen.GROESSE_START,
            Einstellungen.GROESSE_MIN, Einstellungen.GROESSE_MAX,
        )
        ziel.addView(text(getString(R.string.platz_hinweis), 15f, R.color.schrift2, R.font.albert_sans_500).apply {
            setPadding(0, dp(8), 0, 0)
        })
        reglerX = regler(ziel, R.string.lage_x, Einstellungen.LAGE_X, Einstellungen.LAGE_X_START)
        reglerY = regler(ziel, R.string.lage_y, Einstellungen.LAGE_Y, Einstellungen.LAGE_Y_START)
        val zurueck = text(getString(R.string.zuruecksetzen), 15f, R.color.schrift, R.font.albert_sans_600).apply {
            gravity = Gravity.CENTER
            minHeight = dp(48)
            background = welle(form(farbe(R.color.mulde), 16))
            isClickable = true
            isFocusable = true
            accessibilityDelegate = alsKnopf
            setOnClickListener {
                groesse.progress = Einstellungen.GROESSE_START
                reglerX.progress = Einstellungen.LAGE_X_START
                reglerY.progress = Einstellungen.LAGE_Y_START
            }
        }
        ziel.addView(zurueck, LinearLayout.LayoutParams(MATCH_PARENT, WRAP_CONTENT).apply { topMargin = dp(8) })
    }

    /** Das Logo in der Vorschau ziehen. Die Regler laufen mit und speichern. */
    @SuppressLint("ClickableViewAccessibility") // dasselbe geht mit den zwei Reglern
    private fun ziehbar(vorschau: View) {
        var vonX = 0f
        var vonY = 0f
        var lageX = 0f
        var lageY = 0f
        vorschau.setOnTouchListener { v, e ->
            when (e.actionMasked) {
                MotionEvent.ACTION_DOWN -> {
                    vonX = e.x
                    vonY = e.y
                    lageX = reglerX.progress.toFloat()
                    lageY = reglerY.progress.toFloat()
                }
                MotionEvent.ACTION_MOVE -> {
                    val groesse = speicher.getInt(Einstellungen.GROESSE, Einstellungen.GROESSE_START) / 100f
                    val rand = zeichenRand(v.width, v.height, groesse)
                    val wegX = (v.width - 2 * rand).coerceAtLeast(1f)
                    val wegY = (v.height - 2 * rand).coerceAtLeast(1f)
                    reglerX.progress = (lageX + 100 * (e.x - vonX) / wegX).roundToInt().coerceIn(0, 100)
                    reglerY.progress = (lageY + 100 * (e.y - vonY) / wegY).roundToInt().coerceIn(0, 100)
                }
            }
            true
        }
    }

    private fun alsHintergrundSetzen() {
        val direkt = Intent(WallpaperManager.ACTION_CHANGE_LIVE_WALLPAPER).putExtra(
            WallpaperManager.EXTRA_LIVE_WALLPAPER_COMPONENT,
            ComponentName(this, SandWallpaperService::class.java),
        )
        for (absicht in listOf(direkt, Intent(WallpaperManager.ACTION_LIVE_WALLPAPER_CHOOSER))) {
            try {
                startActivity(absicht)
                return
            } catch (_: ActivityNotFoundException) {
                // nächster Weg
            } catch (_: SecurityException) {
                // manche Hersteller sperren den direkten Weg
            }
        }
        Toast.makeText(this, R.string.setzen_fehlt, Toast.LENGTH_LONG).show()
    }

    private fun beschriftung(inhalt: String) =
        text(inhalt, 13f, R.color.schrift2, R.font.albert_sans_600).apply {
            setPadding(0, dp(8), 0, dp(6))
        }

    private fun text(inhalt: String, sp: Float, farbe: Int, art: Int) = TextView(this).apply {
        text = inhalt
        textSize = sp
        setTextColor(farbe(farbe))
        typeface = schrift(art)
    }

    private fun schrift(art: Int): Typeface = resources.getFont(art)

    private fun farbe(id: Int) = getColor(id)

    private fun form(fuellung: Int, radius: Int) = GradientDrawable().apply {
        setColor(fuellung)
        cornerRadius = dp(radius).toFloat()
    }

    private fun welle(inhalt: Drawable) =
        RippleDrawable(ColorStateList.valueOf(0x339681E2), inhalt, form(-1, 16))

    private fun dp(wert: Int) = (wert * resources.displayMetrics.density).roundToInt()
}
