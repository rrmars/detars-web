# DeTars installer for Windows 10/11 (x64).
#   irm https://get.detars.xyz/install.ps1 | iex
# Reads the published stable manifest, downloads the setup program, checks its
# SHA-256 and starts it. Nothing else on the system is changed.
# Keep this file ASCII: Windows PowerShell 5.1 may misread anything else.

& {
  $ErrorActionPreference = 'Stop'
  $site = 'https://get.detars.xyz'
  $repo = 'https://github.com/rrmars/detars-releases-windows-backup/releases'
  $page = 'https://detars.xyz/download/'
  $dir = $null

  try {
    if ($env:OS -ne 'Windows_NT') { throw "this installer is for Windows. For Mac, see $page" }
    if (-not [Environment]::Is64BitOperatingSystem) { throw 'DeTars needs 64-bit Windows 10 or 11.' }
    $curl = Get-Command curl.exe -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1
    if (-not $curl) { throw "curl.exe is missing (it comes with Windows 10 1803 and later). Download the setup from $page" }

    [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
    Write-Host 'Checking the latest DeTars release...'
    $manifest = $null
    foreach ($url in "$site/manifest-win.json", "$site/manifest-win.json", "$repo/latest/download/detars-update-stable.json") {
      try {
        $manifest = Invoke-RestMethod -Uri $url -TimeoutSec 30
        # GitHub serves the file as binary, which older versions hand over unparsed.
        if ($manifest -is [byte[]]) { $manifest = [Text.Encoding]::UTF8.GetString($manifest) }
        if ($manifest -is [string]) { $manifest = $manifest | ConvertFrom-Json }
        break
      } catch { $manifest = $null }
    }
    if (-not $manifest) { throw 'could not read the release manifest. Check your network and try again.' }
    $setup = $manifest.artifacts | Where-Object { $_.platform -eq 'windows' -and $_.arch -eq 'x64' } | Select-Object -First 1
    if (-not $setup) { throw 'no Windows build is listed in the manifest.' }

    $dir = Join-Path ([IO.Path]::GetTempPath()) ('detars-install-' + [Guid]::NewGuid().ToString('N'))
    New-Item -ItemType Directory -Path $dir | Out-Null
    $file = Join-Path $dir ([IO.Path]::GetFileName($setup.fileName))

    Write-Host ('Downloading DeTars {0} ({1:N1} GB)...' -f $manifest.version, ($setup.sizeBytes / 1GB))
    # Every route serves the same file, so a broken download continues on the next one.
    $routes = "$site/win", "$site/win?via=mirror", $setup.downloadUrl, "https://ghproxy.monkeyray.net/$($setup.downloadUrl)"
    $done = $false
    foreach ($round in 1..5) {
      # Leave a crawling route early at first; later take whatever still moves.
      $slowest = if ($round -le 2) { '102400' } else { '1024' }
      foreach ($url in $routes) {
        $options = '-fL', '-#', '--proto', '=https', '--connect-timeout', '15', '--speed-limit', $slowest, '--speed-time', '30', '-C', '-', '-o', $file, $url
        $ErrorActionPreference = 'Continue'   # curl writes its progress to stderr
        & $curl.Source @options
        $ErrorActionPreference = 'Stop'
        if ((Test-Path $file) -and (Get-Item $file).Length -ge $setup.sizeBytes) { $done = $true; break }
        Write-Host 'That route did not finish; continuing on the next one...'
      }
      if ($done) { break }
    }
    if (-not $done) { throw "the download did not finish on any route. Try again later, or download from $page" }

    Write-Host 'Checking the file...'
    $hash = (Get-FileHash -LiteralPath $file -Algorithm SHA256).Hash
    if ($hash -ne $setup.sha256) { throw "checksum mismatch (expected $($setup.sha256), got $hash). The file was not started." }

    Write-Host 'Checksum verified. Starting the setup program...'
    $process = Start-Process -FilePath $file -PassThru
    $process.WaitForExit()   # not -Wait: that would also wait for DeTars itself
    if ($process.ExitCode) { Write-Host "The setup program ended with code $($process.ExitCode); DeTars may not be installed." }
  } catch {
    # No exit here: under "irm | iex" it would close the user's window.
    Write-Host "DeTars install: $($_.Exception.Message)" -ForegroundColor Red
  } finally {
    if ($dir) { Remove-Item -LiteralPath $dir -Recurse -Force -ErrorAction SilentlyContinue }
  }
}
