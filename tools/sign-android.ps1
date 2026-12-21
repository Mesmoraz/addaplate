# Signs the newest tested Android build for Google Play. Creates your upload key the first time.
# The key and its password stay on this computer. Back up the key folder somewhere private.
param([string]$KeyFolder = (Join-Path $HOME 'addaplate-keys'), [string]$Out = (Join-Path $PSScriptRoot '..\_alpha\addaplate-play.aab'))
$ErrorActionPreference = 'Stop'
$jbr = 'C:\Program Files\Android\Android Studio\jbr\bin'
$key = Join-Path $KeyFolder 'upload.jks'
$repo = 'Mesmoraz/addaplate'
# With this variable unset, keytool and jarsigner ask for the password themselves.
$pass = @(); if ($env:UPLOAD_KEYSTORE_PASSWORD) { $pass = @('-storepass:env', 'UPLOAD_KEYSTORE_PASSWORD') }

if (-not (Test-Path $key)) {
    New-Item -ItemType Directory -Force $KeyFolder | Out-Null
    Write-Host 'Creating your upload key. Choose a password and save it in your password manager.'
    & "$jbr\keytool.exe" -genkeypair -keystore $key -alias upload -keyalg RSA -keysize 4096 -validity 10000 -dname 'CN=AddAPlate' @pass
    if ($LASTEXITCODE) { throw 'The key was not created.' }
}
$run = gh run list -R $repo -w apps.yml -s success -L 1 --json databaseId --jq '.[0].databaseId'
if ($LASTEXITCODE -or -not $run) { throw 'No finished Android build found on GitHub.' }
$tmp = Join-Path ([IO.Path]::GetTempPath()) ('addaplate-' + [guid]::NewGuid())
gh run download $run -R $repo -n android -D $tmp
if ($LASTEXITCODE) { throw 'The build could not be downloaded. Builds expire after 90 days; run "Phone apps" again on GitHub.' }
$aab = (Get-ChildItem $tmp -Recurse -Filter *.aab | Select-Object -First 1).FullName
New-Item -ItemType Directory -Force (Split-Path $Out) | Out-Null
Write-Host 'Signing. Enter your key password if asked.'
& "$jbr\jarsigner.exe" -keystore $key @pass -sigalg SHA256withRSA -digestalg SHA-256 -signedjar "$tmp\signed.aab" $aab upload | Select-Object -Last 3 | Out-Host
if ($LASTEXITCODE) { throw 'Signing failed. Check the password.' }
$check = & "$jbr\jarsigner.exe" -verify "$tmp\signed.aab"
if ("$check" -notmatch 'jar verified') { throw 'The signed file did not verify.' }
Copy-Item "$tmp\signed.aab" $Out -Force
Write-Host "Ready to upload: $((Resolve-Path $Out).Path)"
