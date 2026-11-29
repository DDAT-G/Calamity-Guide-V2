# Copy only the three reviewed source files. No downloads, no game launching, no save edits.
[CmdletBinding()]
param([string]$ModSources = (Join-Path ([Environment]::GetFolderPath('MyDocuments')) 'My Games\Terraria\tModLoader\ModSources'))
$ErrorActionPreference = 'Stop'
$source = Join-Path $PSScriptRoot 'CalamityLootProbe'
if (-not (Test-Path -LiteralPath $ModSources -PathType Container)) { throw "ModSources not found. Use -ModSources with your actual path after creating a mod in tModLoader." }
$destination = Join-Path $ModSources 'CalamityLootProbe'
$names = @('build.txt','CalamityLootProbe.cs','ExportCommand.cs')
foreach ($name in $names) { if (-not (Test-Path -LiteralPath (Join-Path $source $name) -PathType Leaf)) { throw "Missing source: $name" } }
if (Test-Path -LiteralPath $destination) { throw "Destination already exists. Back up or rename the old probe manually; no files were overwritten." }
New-Item -ItemType Directory -Path $destination | Out-Null
foreach ($name in $names) { Copy-Item -LiteralPath (Join-Path $source $name) -Destination (Join-Path $destination $name) }
Write-Host "Installed source files: $destination"
Write-Host 'Open tModLoader > Workshop > Develop Mods > Calamity Loot Probe > Build + Reload.'
Write-Host 'Use a temporary single-player world. Enter /lootprobe. Share only the generated loot-probe JSON.'
