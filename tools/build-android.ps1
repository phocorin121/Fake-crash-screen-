param([switch]$Offline)
$ErrorActionPreference = 'Stop'
$repoRoot = Split-Path -Parent $PSScriptRoot
$androidRoot = Join-Path $repoRoot 'android'
if (-not $env:ANDROID_HOME) { $env:ANDROID_HOME = Join-Path $env:LOCALAPPDATA 'Android\Sdk' }
if (-not (Test-Path -LiteralPath $env:ANDROID_HOME)) { throw 'Android SDK not found. Set ANDROID_HOME to the SDK directory.' }
$env:ANDROID_SDK_ROOT = $env:ANDROID_HOME
$env:GRADLE_USER_HOME = Join-Path $repoRoot '.build-cache\gradle'
$env:ANDROID_USER_HOME = Join-Path $repoRoot '.build-cache\android-user'
$gradleArgs = @('-p', $androidRoot, '--no-daemon', ':app:assembleDebug', ':app:testDebugUnitTest', ':app:lintDebug', ':app:assembleDebugAndroidTest', '--console=plain')
if ($Offline) { $gradleArgs += '--offline' }
& (Join-Path $androidRoot 'gradlew.bat') @gradleArgs
if ($LASTEXITCODE -ne 0) { throw "Gradle failed with exit code $LASTEXITCODE" }
$artifactRoot = Join-Path $repoRoot 'artifacts'
New-Item -ItemType Directory -Path $artifactRoot -Force | Out-Null
$apkPath = Join-Path $artifactRoot 'PrankScreen-debug.apk'
Copy-Item -LiteralPath (Join-Path $androidRoot 'app\build\outputs\apk\debug\app-debug.apk') -Destination $apkPath
$apkHash = (Get-FileHash -Algorithm SHA256 -LiteralPath $apkPath).Hash.ToLowerInvariant()
[IO.File]::WriteAllText((Join-Path $artifactRoot 'PrankScreen-debug.apk.sha256'), "$apkHash  PrankScreen-debug.apk`n", [Text.UTF8Encoding]::new($false))
Write-Host "APK: $apkPath"
Write-Host "SHA-256: $apkHash"
