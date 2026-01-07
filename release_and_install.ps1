
# release_and_install.ps1

$ErrorActionPreference = "Stop"

Write-Host "Starting Release Build process..."

# Check if we are in the root or need to verify the android/ folder exists
if (-not (Test-Path "android")) {
    Write-Error "Could not find 'android' directory. Please run this script from the project root."
    exit 1
}

# 1. Run Gradle Build
Write-Host "Navigate to android folder..."
Push-Location android

Write-Host "Running ./gradlew app:assembleRelease..."
cmd /c "gradlew app:assembleRelease"

if ($LASTEXITCODE -ne 0) {
    Write-Error "Gradle build failed with exit code $LASTEXITCODE"
    Pop-Location
    exit $LASTEXITCODE
}

Pop-Location
Write-Host "Build successful."

# 2. Install APK
$ApkPath = "android\app\build\outputs\apk\release\app-release.apk"
$AdbPath = "$env:ANDROID_HOME\platform-tools\adb.exe"

# Verify APK exists
if (-not (Test-Path $ApkPath)) {
    Write-Error "APK file not found at: $ApkPath"
    exit 1
}

# Verify ADB exists
if (-not (Test-Path $AdbPath)) {
    Write-Warning "ADB not found at expected path: $AdbPath"
    Write-Warning "Attempting to use 'adb' from PATH..."
    $AdbPath = "adb"
}

Write-Host "Uninstalling existing app..."
& $AdbPath uninstall com.anonymous.starapp

Write-Host "Installing APK from $ApkPath using $AdbPath..."
& $AdbPath install -r $ApkPath

Write-Host "Installation process complete."
