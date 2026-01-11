# Add project specific ProGuard rules here.
# You can control the set of applied configuration files using the
# proguardFiles setting in build.gradle.

# Keep React Native classes
-keep class com.facebook.react.** { *; }
-keep class com.facebook.hermes.** { *; }
-keep class com.facebook.jni.** { *; }

# Keep Expo classes
-keep class expo.** { *; }
-keep class versioned.host.exp.exponent.** { *; }

# Keep native methods
-keepclasseswithmembernames class * {
    native <methods>;
}

# Keep JavaScript interface
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}

# Remove logging
-assumenosideeffects class android.util.Log {
    public static *** d(...);
    public static *** v(...);
    public static *** i(...);
}

# Remove debug code
-assumenosideeffects class * {
    public static *** d(...);
    public static *** v(...);
}

# Aggressive optimization for smaller APK size
-optimizationpasses 10
-allowaccessmodification
-repackageclasses ''
-optimizations !code/simplification/arithmetic,!code/simplification/cast,!field/*,!class/merging/*
-dontpreverify
-dontusemixedcaseclassnames
-dontskipnonpubliclibraryclasses
-mergeinterfacesaggressively
-overloadaggressively
-flattenpackagehierarchy ''
-optimizeaggressively

# Remove unused code and resources
-dontwarn **
-keepattributes *Annotation*
-keepattributes Signature
-keepattributes Exceptions
-keepattributes SourceFile,LineNumberTable
-keepattributes InnerClasses,EnclosingMethod

# Keep only necessary classes
-keep class com.facebook.react.** { *; }
-keep class com.facebook.hermes.** { *; }
-keep class expo.modules.** { *; }

# Remove all logging in release builds
-assumenosideeffects class android.util.Log {
    public static boolean isLoggable(java.lang.String, int);
    public static int v(...);
    public static int i(...);
    public static int w(...);
    public static int d(...);
    public static int e(...);
}

# Remove debug assertions
-assumenosideeffects class kotlin.jvm.internal.Intrinsics {
    static void checkNotNull(...);
    static void checkNotNullExpressionValue(...);
    static void checkParameterIsNotNull(...);
}

# Remove unused string resources
-assumenosideeffects class java.lang.String {
    public java.lang.String intern();
}

# Remove unused code more aggressively
-assumenosideeffects class kotlin.jvm.internal.Intrinsics {
    static void checkParameterIsNotNull(java.lang.Object, java.lang.String);
}

# Remove console logs
-assumenosideeffects class com.facebook.common.logging.FLog {
    public static void d(...);
    public static void v(...);
    public static void i(...);
}

# Enable resource shrinking
-keepclassmembers class **.R$* {
    public static <fields>;
}

