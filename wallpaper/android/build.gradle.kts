plugins {
    id("com.android.application") version "8.10.1" apply false
    id("org.jetbrains.kotlin.android") version "2.2.21" apply false
}

System.getenv("ELANUM_BUILD_DIR")?.let { layout.buildDirectory.set(file("$it/root")) }
