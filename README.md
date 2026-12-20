# Pac

Browser-side ad and tracker blocking: proxy auto-config files, a userscript, and registry files that apply the PAC.

## Contents

| File | Purpose |
|------|---------|
| `BlockAdsLite.pac` | Lite PAC: the built-in rules plus `..\PiHole\Domains-Lite.txt`. Small enough for every browser. **Use this one with Chrome and Edge.** |
| `BlockAds.pac` | Full PAC: the built-in rules plus `..\PiHole\Domains-Full.txt` (about 100,000 domains, over 2 MB). Chrome and Edge refuse PAC files over 1 MB and fall back to a direct connection, so this file only works in clients without that limit. |
| `GSecurity.user.js` | Userscript (Tampermonkey or similar). Blocks ads, crypto miners, malicious scripts, trackers, fingerprinting and popups. |
| `PacLite.reg` | Sets `AutoConfigURL` for the current user to the hosted `BlockAdsLite.pac`. |
| `Pac.reg` | Sets `AutoConfigURL` for the current user to the hosted `BlockAds.pac` (Full). |

Both PAC files send blocked hosts and URLs (including URLs containing `xss`) to a blackhole proxy at `127.0.0.1:3421`. Everything else goes `DIRECT`. Each has a whitelist, an on/off toggle (`isEnabled`) and a debug flag.

## Usage

**PAC file**

1. Double-click `PacLite.reg` (or `Pac.reg` for Full) and accept the prompt. This points Windows at the hosted PAC.
2. To use a local copy instead, edit the `AutoConfigURL` value to a `file:///` URL.
3. To undo, delete the `AutoConfigURL` value under `HKCU\Software\Microsoft\Windows\CurrentVersion\Internet Settings`.

**Importing PiHole domains into the PAC**

```powershell
..\PiHole\Pihole.ps1 -ExportDomains                 # writes ..\PiHole\Domains-Lite.txt
..\PiHole\Pihole.ps1 -ExportDomains -Mode Full      # writes ..\PiHole\Domains-Full.txt
.\Update-Pac.ps1 -PacFile .\BlockAdsLite.pac        # Lite list into BlockAdsLite.pac (default list is Domains-Lite.txt)
.\Update-Pac.ps1 -DomainList ..\PiHole\Domains-Full.txt -PacFile .\BlockAds.pac
```

`Update-Pac.ps1` rewrites the block between `// BEGIN PIHOLE DOMAINS` and `// END PIHOLE DOMAINS`. The generated code is ES3 only. Listed domains and their subdomains are blocked.

Note: Chrome and Edge only pass the scheme and host of HTTPS URLs to the PAC, so the URL-path rules (`adUrlRegex`, `adWebBugRegex`, the `xss` check) only apply to plain HTTP there. Host rules work for both.

**Userscript**

Install a userscript manager and open `GSecurity.user.js` in it.

## Releases

`Releases/0.0.1/Pac-0.0.1.zip` contains the PAC, the userscript and `Pac.reg`.

## License

The userscript is MIT licensed (see its header).
