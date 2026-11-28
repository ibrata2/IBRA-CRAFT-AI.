$ErrorActionPreference = 'Stop'
$compiler = Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
if (-not (Test-Path -LiteralPath $compiler)) { throw 'Windows .NET Framework compiler is missing.' }
$source = Join-Path $PSScriptRoot 'Launcher.cs'
$html = Join-Path $PSScriptRoot 'index.html'
$output = Join-Path $PSScriptRoot 'IBRA-CRAFT-AI.exe'
& $compiler /nologo /target:winexe /platform:x64 /optimize+ /reference:System.Windows.Forms.dll "/resource:$html,IBRA.Index" "/out:$output" $source
if ($LASTEXITCODE -ne 0) { throw 'Build failed.' }
Write-Output $output
