# Browser filtering with PAC files

These files tell a compatible browser how to route selected requests. The collection also includes a userscript and Windows registry settings. Start with the Lite list if you use Chrome or Edge.

A PAC file affects only software that honors its proxy configuration. It can break a site, miss a tracker or conflict with a work proxy. Save your existing proxy URL before applying the registry changes so you can restore it later.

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

## Legal disclaimer

Filtering and proxy rules can break websites, redirect traffic or miss unwanted requests. Review the rules and keep a copy of the previous network configuration.

This project is provided as is. To the extent permitted by law, the authors and contributors disclaim warranties and liability for harm arising from its use. This notice does not change any applicable license or limit rights that the law protects.
