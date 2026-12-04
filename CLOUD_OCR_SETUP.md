# Cloud OCR setup

The browser sends the cropped meter image to a Cloudflare Worker, which forwards it to Google Cloud Vision for recognition. The Worker does not persist the image. The Google API key is stored as a Worker secret and is never included in the app.

## 1. Configure Google Cloud Vision

1. Create or select a Google Cloud project and enable the Cloud Vision API.
2. Enable billing and create an API key restricted to the Cloud Vision API.
3. Configure an appropriate daily API quota and billing alerts.

## Test the key before storing it in Cloudflare

From this directory, run the following in PowerShell. The key is entered as a secure prompt and is sent directly from your computer to Google; it is not added to the app or shell command history.

```powershell
$imagePath = Join-Path (Get-Location) 'Croped.png'
if (-not (Test-Path $imagePath)) {
    throw "Run Set-Location to the utility-bill-manager-app folder first."
}

$secureKey = Read-Host 'Google Cloud Vision API key' -AsSecureString
$keyPointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secureKey)
try {
    $apiKey = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($keyPointer)
    $imageBase64 = [Convert]::ToBase64String([IO.File]::ReadAllBytes($imagePath))
    $body = @{
        requests = @(@{
            image = @{ content = $imageBase64 }
            features = @(@{ type = 'TEXT_DETECTION'; maxResults = 20 })
        })
    } | ConvertTo-Json -Depth 8

    $result = Invoke-RestMethod `
        -Uri 'https://vision.googleapis.com/v1/images:annotate' `
        -Method Post `
        -Headers @{ 'X-Goog-Api-Key' = $apiKey } `
        -ContentType 'application/json' `
        -Body $body

    $result.responses[0].fullTextAnnotation.text
} finally {
    [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($keyPointer)
    $secureKey.Dispose()
    Remove-Variable apiKey, imageBase64, body -ErrorAction SilentlyContinue
}
```

If Google returns recognized text, the key works. If it returns an API error, check that billing and the Cloud Vision API are enabled and that the key's API restriction allows Cloud Vision. Once verified, store it as a Worker secret using the steps below.

## 2. Configure and deploy the Worker

From this directory, install Wrangler or run it through `npx`:

```powershell
npx wrangler login
npx wrangler deploy
npx wrangler secret put GOOGLE_VISION_API_KEY
```

Before deploying, update `ALLOWED_ORIGINS` in `wrangler.toml` to the exact origin serving this app, for example `https://example.github.io`. Keep the local origins if you also want to test from `http://127.0.0.1:8765`.

The configuration also allows `https://utility-bill-manager-app.vercel.app`. After changing `ALLOWED_ORIGINS`, run `npx wrangler deploy` to update the Worker; uploading the static app to Vercel does not update it. Preview URLs on other Vercel hosts have different origins and need to be explicitly allowed if used for OCR. This origin check is not authentication.

The first deploy prints a Worker URL similar to `https://utility-meter-cloud-ocr.<account>.workers.dev`. `wrangler secret put` prompts for the key and automatically deploys a new Worker version with that secret.

## 3. Connect the app

Set `window.CLOUD_OCR_ENDPOINT` in `cloud-ocr-config.js` to the deployed Worker URL, then publish the static app. For example:

```js
window.CLOUD_OCR_ENDPOINT = 'https://utility-meter-cloud-ocr.example.workers.dev';
```

Do not put the Google API key in `cloud-ocr-config.js` or any other browser file.

## Local Worker testing

Run `npx wrangler dev` and temporarily set the app endpoint to `http://127.0.0.1:8787`. The local app origin must remain in `ALLOWED_ORIGINS`.

For local development, create a `.dev.vars` file containing `GOOGLE_VISION_API_KEY=...`. This file is ignored by Git; do not commit the key.

To test the app locally, start a static server from this directory, for example:

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

On Windows, double-click `start-app.cmd` instead. It reuses the app server if it is already running, or starts one with Python 3, then opens the app in the default browser. If port 8765 is occupied by a different server, the launcher reports an error instead of opening the wrong app.

The browser stores data for `file://` and `http://127.0.0.1:8765/` separately. To move existing data once, export it as CSV from Settings in the file-based app, then import it from Settings in the HTTP app. Import merges by date and replaces matching entries, so back up any data already in the HTTP app first. Continue using the launcher and the same browser afterwards.

Open `http://127.0.0.1:8765/` instead of opening `index.html` directly with a `file://` URL. Directly opened files have a `null` origin and are not permitted by the Worker's origin policy. Keep the server running while using the app.

The Worker accepts JPEG/PNG crops up to about 5 MB and returns recognized text plus 4–8 digit candidates. Recognized decimal points and commas are preserved as decimal points, with up to three decimal places. For gas, the app also suggests a decimal candidate when OCR separates fractional digits with spaces, such as `26182.2 8 6`. If the gas separator is missing, select the number of digits actually read in the red area; gas does not use automatic color detection.

For electricity, include the red frame around the final digit when cropping. If the app detects a frame and an unambiguous integer OCR result, it suggests putting one decimal place before the final digit. Color and OCR detection can fail: the crop may miss the frame, other red areas may be mistaken for it, or OCR may omit a digit. The app displays the original OCR text and retains the original candidate. Always check every digit and the decimal point against the meter before applying the reading; correct it manually when necessary. Other meters require a missing separator to be entered manually.
