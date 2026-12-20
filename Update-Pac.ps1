<#
.SYNOPSIS
    Copies a PiHole domain list into BlockAds.pac.
.DESCRIPTION
    Replaces the block between "// BEGIN PIHOLE DOMAINS" and "// END PIHOLE DOMAINS" in BlockAds.pac
    with an ES3 object literal (no let/const/arrow functions/Set), so old PAC engines can parse it.
    Create the list first with:  ..\PiHole\Pihole.ps1 -ExportDomains   (add -Mode Full for the big list)
.PARAMETER DomainList
    Text file, one domain per line. Default: ..\PiHole\Domains-Lite.txt
.PARAMETER PacFile
    PAC file to update. Default: BlockAdsLite.pac next to this script (matches the default Lite list).
    Use -PacFile .\BlockAds.pac for the Full build.
.EXAMPLE
    .\Update-Pac.ps1
    .\Update-Pac.ps1 -DomainList ..\PiHole\Domains-Full.txt -PacFile .\BlockAds.pac
#>
[CmdletBinding()]
param (
    [string]$DomainList = (Join-Path $PSScriptRoot '..\PiHole\Domains-Lite.txt'),
    [string]$PacFile = (Join-Path $PSScriptRoot 'BlockAdsLite.pac')
)
$ErrorActionPreference = 'Stop'
$begin = '// BEGIN PIHOLE DOMAINS'
$end = '// END PIHOLE DOMAINS'

$domains = Get-Content -Path $DomainList |
    ForEach-Object { $_.Trim().ToLower() } |
    Where-Object { $_ -match '^[a-z0-9][a-z0-9.\-]*\.[a-z]{2,}$' } |
    Sort-Object -Unique
if (-not $domains) { throw "No valid domains in $DomainList" }

# Drop entries whose parent domain is already listed (the PAC matches parents anyway). Keeps the file smaller.
$all = New-Object 'System.Collections.Generic.HashSet[string]' (,[string[]]@($domains))
$domains = @($domains | Where-Object {
    $h = $_; $covered = $false
    while ($h.Contains('.')) {
        $h = $h.Substring($h.IndexOf('.') + 1)
        if ($all.Contains($h)) { $covered = $true; break }
    }
    -not $covered
})
Write-Host "$($domains.Count) domains after removing subdomains of listed parents."

$body = New-Object System.Collections.Generic.List[string]
$body.Add($begin)
$body.Add("// $(@($domains).Count) domains from $(Split-Path $DomainList -Leaf), generated $(Get-Date -Format 'yyyy-MM-dd HH:mm')")
$body.Add('var piholeDomains = {')
$items = @($domains | ForEach-Object { "`"$_`":1" })
for ($i = 0; $i -lt $items.Count; $i += 5) {
    $chunk = $items[$i..([math]::Min($i + 4, $items.Count - 1))] -join ','
    $sep = if ($i + 5 -lt $items.Count) { ',' } else { '' }
    $body.Add("    $chunk$sep")
}
$body.Add('};')
$body.Add($end)

$text = Get-Content -Raw -Path $PacFile
$pattern = '(?s)' + [regex]::Escape($begin) + '.*?' + [regex]::Escape($end)
if ($text -notmatch $pattern) { throw "Markers not found in $PacFile" }
$new = $text -replace $pattern, (($body -join "`r`n") -replace '\$', '$$$$')
[IO.File]::WriteAllText($PacFile, $new, (New-Object System.Text.UTF8Encoding($false)))
$kb = [math]::Round((Get-Item $PacFile).Length / 1KB)
Write-Host "Updated $PacFile with $(@($domains).Count) domains ($kb KB)."
if ($kb -gt 1024) { Write-Warning 'PAC is over 1 MB. Chrome and some other clients refuse PAC files this large.' }
