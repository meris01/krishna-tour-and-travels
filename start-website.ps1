$ProjectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $ProjectRoot
node .\node_modules\vite\bin\vite.js --port=3000 --host=0.0.0.0 --strictPort
