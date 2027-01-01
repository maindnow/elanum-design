import java.awt.Color
import java.awt.Image
import java.awt.RenderingHints
import java.awt.image.BufferedImage
import javax.imageio.ImageIO
import org.jetbrains.kotlin.gradle.dsl.JvmTarget

plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

// Ausgaben und Schlüssel bleiben auf Wunsch ausserhalb des Repos.
System.getenv("ELANUM_BUILD_DIR")?.let { layout.buildDirectory.set(file("$it/app")) }
val schluessel: String? = System.getenv("ELANUM_KEYSTORE")

android {
    namespace = "ch.elanum.wallpaper"
    compileSdk = 36
    buildToolsVersion = "36.0.0"

    defaultConfig {
        applicationId = "ch.elanum.wallpaper"
        minSdk = 26
        targetSdk = 36
        versionCode = 6
        versionName = "1.5.0"
    }
    signingConfigs {
        if (schluessel != null) create("release") {
            storeFile = file(schluessel)
            storePassword = System.getenv("ELANUM_KEYSTORE_PASSWORT")
            keyAlias = System.getenv("ELANUM_KEY_ALIAS") ?: "elanum"
            keyPassword = System.getenv("ELANUM_KEYSTORE_PASSWORT")
        }
    }
    buildTypes {
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"))
            signingConfig = signingConfigs.findByName("release")
        }
    }
    packaging {
        resources.excludes += listOf("kotlin/**", "kotlin-tooling-metadata.json", "META-INF/version-control-info.textproto")
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}

kotlin {
    compilerOptions { jvmTarget.set(JvmTarget.JVM_17) }
}

/** Holt Shader und Logo aus ../kern in die APK und rechnet daraus Icon und Vorschaubild. */
abstract class KernTask : DefaultTask() {
    @get:InputFiles
    @get:PathSensitive(PathSensitivity.NAME_ONLY)
    abstract val quellen: ConfigurableFileCollection

    @get:OutputDirectory
    abstract val assetsZiel: DirectoryProperty

    @get:OutputDirectory
    abstract val resZiel: DirectoryProperty

    @TaskAction
    fun bauen() {
        val dateien = quellen.files.associateBy { it.name }
        val assets = assetsZiel.get().asFile.resolve("kern").apply { deleteRecursively(); mkdirs() }
        for (name in listOf("relief.frag", "bild.frag", "logo.png", "murmel.png", "form.png")) {
            val datei = dateien[name]?.takeIf { it.isFile } ?: throw GradleException("kern/$name fehlt")
            datei.copyTo(assets.resolve(name), overwrite = true)
        }
        val res = resZiel.get().asFile.resolve("drawable-nodpi").apply { mkdirs() }
        val zeichen = beschneiden(ImageIO.read(assets.resolve("logo.png")))
        // App-Icon: Zeichen in der sicheren Zone (66 von 108 dp).
        ImageIO.write(setzen(zeichen, 432, 432, null, 232, 0.5), "png", res.resolve("zeichen.png"))
        // Vorschaubild in der Hintergrund-Auswahl: gleiche Lage wie im Wallpaper.
        ImageIO.write(
            setzen(zeichen, 360, 640, Color(0xF5, 0xE7, 0xCD), 194, 0.44),
            "png",
            res.resolve("vorschau.png"),
        )
    }

    private fun beschneiden(bild: BufferedImage): BufferedImage {
        var links = bild.width
        var oben = bild.height
        var rechts = -1
        var unten = -1
        for (y in 0 until bild.height) for (x in 0 until bild.width) {
            if (bild.getRGB(x, y) ushr 24 > 8) {
                links = minOf(links, x); rechts = maxOf(rechts, x)
                oben = minOf(oben, y); unten = maxOf(unten, y)
            }
        }
        return if (rechts < 0) bild else bild.getSubimage(links, oben, rechts - links + 1, unten - oben + 1)
    }

    private fun setzen(
        zeichen: BufferedImage, breite: Int, hoehe: Int, grund: Color?, groesse: Int, mitteY: Double,
    ): BufferedImage {
        val ziel = BufferedImage(breite, hoehe, BufferedImage.TYPE_INT_ARGB)
        val g = ziel.createGraphics()
        if (grund != null) {
            g.color = grund
            g.fillRect(0, 0, breite, hoehe)
        }
        g.setRenderingHint(RenderingHints.KEY_INTERPOLATION, RenderingHints.VALUE_INTERPOLATION_BICUBIC)
        val faktor = groesse.toDouble() / maxOf(zeichen.width, zeichen.height)
        val w = (zeichen.width * faktor).toInt()
        val h = (zeichen.height * faktor).toInt()
        val klein = zeichen.getScaledInstance(w, h, Image.SCALE_AREA_AVERAGING)
        g.drawImage(klein, (breite - w) / 2, (hoehe * mitteY - h / 2.0).toInt(), null)
        g.dispose()
        return ziel
    }
}

androidComponents {
    onVariants { variante ->
        val kern = tasks.register<KernTask>("kern${variante.name.replaceFirstChar { it.uppercase() }}") {
            for (name in listOf("relief.frag", "bild.frag", "logo.png", "murmel.png", "form.png")) quellen.from(rootProject.file("../kern/$name"))
        }
        variante.sources.assets?.addGeneratedSourceDirectory(kern, KernTask::assetsZiel)
        variante.sources.res?.addGeneratedSourceDirectory(kern, KernTask::resZiel)
    }
}
