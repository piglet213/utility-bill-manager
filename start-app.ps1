$ErrorActionPreference = 'Stop'
$url = 'http://127.0.0.1:8765/'
$indexPath = Join-Path $PSScriptRoot 'index.html'

function Test-AppServer {
    try {
        $response = Invoke-WebRequest -Uri "${url}index.html" -UseBasicParsing -TimeoutSec 2
        $localBytes = [System.IO.File]::ReadAllBytes($indexPath)
        $remoteBytes = $response.RawContentStream.ToArray()
        $hash = [System.Security.Cryptography.SHA256]::Create()
        try {
            return [Convert]::ToBase64String($hash.ComputeHash($localBytes)) -eq
                [Convert]::ToBase64String($hash.ComputeHash($remoteBytes))
        } finally {
            $hash.Dispose()
        }
    } catch {
        return $false
    }
}

function Test-PortInUse {
    $client = [System.Net.Sockets.TcpClient]::new()
    try {
        $client.Connect('127.0.0.1', 8765)
        return $true
    } catch [System.Net.Sockets.SocketException] {
        return $false
    } finally {
        $client.Dispose()
    }
}

try {
    if (-not (Test-Path -LiteralPath $indexPath -PathType Leaf)) {
        throw "Cannot find index.html in $PSScriptRoot."
    }

    if (-not (Test-AppServer)) {
        if (Test-PortInUse) {
            throw 'Port 8765 is already in use by another server. Stop that server and try again.'
        }

        $python = Get-Command python.exe -ErrorAction SilentlyContinue
        if (-not $python) {
            throw 'Python 3 is required to start the local app server. Install Python and try again.'
        }

        $server = Start-Process -FilePath $python.Source -ArgumentList @(
            '-m', 'http.server', '8765', '--bind', '127.0.0.1',
            '--directory', ('"{0}"' -f $PSScriptRoot)
        ) -WindowStyle Hidden -PassThru

        $ready = $false
        for ($attempt = 0; $attempt -lt 20; $attempt++) {
            Start-Sleep -Milliseconds 250
            if (Test-AppServer) {
                $ready = $true
                break
            }
            if ($server.HasExited) { break }
        }
        if (-not $ready) {
            if (-not $server.HasExited) {
                Stop-Process -Id $server.Id
            }
            throw 'The local app server did not start. Check Python and whether port 8765 is available.'
        }
    }

    Start-Process $url
} catch {
    Write-Host "Unable to open the app: $($_.Exception.Message)"
    exit 1
}
