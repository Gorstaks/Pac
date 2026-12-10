// Ads-Blocking Proxy Auto-Configuration (PAC) File
// Author: Gorstak
// Modified to block URLs containing "xss" and updated blacklist

// Configuration Variables
var normal = "DIRECT";              // Default pass-through for non-blocked traffic
var blackhole = "PROXY 127.0.0.1:3421"; // Blackhole proxy for blocked traffic
var isEnabled = 1;                  // Toggle for enabling/disabling ad-blocking (1 = enabled)
var debug = 0;                      // Debugging flag (1 = enabled)

// Whitelist: Domains explicitly allowed, bypassing all filters
var whitelist = [
    "twitter.com",
    "x.com",
    "perplexity.ai",
    "mediafire.com",
    "apple.com",
    "schooner.com",
    "citibank.com",
    "ebay.com",
    "yahoo.com",
    "discord.com",
    "click.discord.com",
    "discordapp.com",
    "cdn.discordapp.com",
    "cdn.discord.app",
    "discord.gg",
    "discord.media",
    "discordapp.net",
    "media.discordapp.net",
    "discordstatus.com",
    "dis.gd",
    "discordcdn.com",
    "aliexpress.com",
    "tenor.com",
    "media.tenor.com"
];

// Comprehensive Regular Expression for Ad/Tracking Domains and Subdomains
var adDomainRegex = /^(?:.*[-_.])?(ads?|adv(ert(s|ising)?)?|banners?|track(er|ing|s)?|beacons?|doubleclick|adservice|adnxs|adtech|googleads|gads|adwords|partner|sponsor(ed)?|click(s|bank|tale|through)?|pop(up|under)s?|promo(tion)?|market(ing|er)?|affiliates?|metrics?|stat(s|counter|istics)?|analytics?|pixel(s)?|campaign|traff(ic|iq)|monetize|syndicat(e|ion)|revenue|yield|impress(ion)?s?|conver(sion|t)?|audience|target(ing)?|behavior|profil(e|ing)|telemetry|survey|poll|outbrain|taboola|quantcast|scorecard|omniture|comscore|krux|bluekai|exelate|adform|adroll|rubicon|vungle|inmobi|flurry|mixpanel|heap|amplitude|optimizely|bizible|pardot|hubspot|marketo|eloqua|salesforce|media(math|net)|criteo|appnexus|turn|adbrite|admob|adsonar|adscale|zergnet|revcontent|mgid|nativeads|contentad|displayads|bannerflow|adblade|adcolony|chartbeat|newrelic|pingdom|gauges|kissmetrics|webtrends|tradedesk|bidder|auction|rtb|programmatic|splash|interstitial|overlay)\./i;

// Regular Expression for Ad-Related URL Patterns and XSS Blocking
var adUrlRegex = /(?:\/(?:adcontent|img\/adv|web\-ad|iframead|contentad|ad\/image|video\-ad|stats\/event|xtclicks|adscript|bannerad|googlead|adhandler|adimages|embed\-log|adconfig|tracking\/track|tracker\/track|adrequest|nativead|adman|advertisement|adframe|adcontrol|adoverlay|adserver|adsense|google\-ads|ad\-banner|banner\-ad|campaign\/advertiser|adplacement|adblockdetect|advertising|admanagement|adprovider|adrotation|adtop|adbottom|adleft|adright|admiddle|adlarge|adsmall|admicro|adunit|adcall|adlog|adcount|adserve|adsrv|adsys|adtrack|adview|adwidget|adzone|banner\/adv|google_tag|image\/ads|sidebar\-ads|footer\-ads|top\-ads|bottom\-ads|new\-ads|search\-ads|lazy\-ads|responsive\-ads|dynamic\/ads|external\/ads|mobile\-ads|house\-ads|blog\/ads|online\/ads|pc\/ads|left\-ads|right\-ads|ads\/square|ads\/text|ads\/html|ads\/js|ads\.php|ad\.js|ad\.css|\?affiliate=|\?advertiser=|\&adspace=|\&adserver=|\&adgroupid=|\&adpageurl=|\.adserve|\.ads\d|\.adspace|\.adsense|\.adserver|\.google\-ads|\.banner\-ad|\.ad\-banner|\.adplacement|\.advertising|\.admanagement|\.adprovider|\.adrotation|\.adtop|\.adbottom|\.adleft|\.adright|\.admiddle|\.adlarge|\.adsmall|\.admicro|\.adunit|\.adcall|\.adlog|\.adcount|\.adserve|\.adsrv|\.adsys|\.adtrack|\.adview|\.adwidget|\.adzone|xss))/i;

// Regular Expression for Common Ad Subdomains
var adSubdomainRegex = /^(?:adcreative(s)?|imageserv|media(mgr)?|stats|switch|track(2|er)?|view|ad(s)?\d{0,3}|banner(s)?\d{0,3}|click(s)?\d{0,3}|count(er)?\d{0,3}|servedby\d{0,3}|toolbar\d{0,3}|pageads\d{0,3}|pops\d{0,3}|promos\d{0,3})\./i;

// Regular Expression for Web Bugs and Flash Ads
var adWebBugRegex = /(?:\/(?:1|blank|b|clear|pixel|transp|spacer)\.gif|\.swf)$/i;

// Blacklist: Explicitly blocked domains
var blacklist = [
    "adtago.s3.amazonaws.com",
    "analyticsengine.s3.amazonaws.com",
    "advice-ads.s3.amazonaws.com",
    "affiliationjs.s3.amazonaws.com",
    "advertising-api-eu.amazon.com",
    "ssl.google-analytics.com",
    "fastclick.com",
    "fastclick.net",
    "media.fastclick.net",
    "cdn.fastclick.net",
    "analytics.yahoo.com",
    "global.adserver.yahoo.com",
    "ads.yap.yahoo.com",
    "appmetrica.yandex.com",
    "yandexadexchange.net",
    "analytics.mobile.yandex.net",
    "extmaps-api.yandex.net",
    "adsdk.yandex.ru",
    "appmetrica.yandex.com",
    "hotjar.com",
    "static.hotjar.com",
    "api-hotjar.com",
    "jotjar-analytics.com",
    "mouseflow.com",
    "freshmarketer.com",
    "luckyorange.com",
    "cdn.luckyorange.com",
    "w1.luckyorange.com",
    "upload.luckyorange.com",
    "cs.luckyorange.com",
    "settings.luckyorange.com",
    "stats.wp.com",
    "app.bugsnag.com",
    "api.bugsnag.com",
    "notify.bugsnag.com",
    "sessions.bugsnag.com",
    "browser.sentry-cdn.com",
    "app.getsentry.com",
    "amazonaws.com",
    "amazonaax.com",
    "amazonclix.com",
    "assoc-amazon.com",
    "ads.google.com",
    "pagead2.googlesyndication.com",
    "pagead2.googleadservices.com",
    "amazon-adsystem.com",
    "googleadservices.com",
    "doubleclick.net",
    "ad.doubleclick.net",
    "static.doubleclick.net",
    "m.doubleclick.net",
    "mediavisor.doubleclick.net",
    "googleads.g.doubleclick.net",
    "adclick.g.doubleclick.net",
    "carbonads.net",
    "advertising.amazon.com",
    "advertising.amazon.ca",
    "google-analytics.com",
    "doubleclick.net",
    "doubleclick.com",
    "doubleclick.de",
    "partner.googleadservices.com",
    "googlesyndication.com",
    "google-analytics.com",
    "zedo.com",
    "amazon.ae",
    "amazon.cn",
    "advertising.amazon.co.jp",
    "amazon.co.uk",
    "advertising.amazon.com.au",
    "advertising.amazon.com.mx",
    "advertising.amazon.de",
    "advertising.amazon.es",
    "advertising.amazon.fr",
    "advertising.amazon.in",
    "advertising.amazon.it",
    "advertising.amazon.sa",
    "bingads.microsoft.com",
    "adcash.com",
    "taboola.com",
    "outbrain.com",
    "smartyads.com",
    "popads.net",
    "adpushup.com",
    "trafficforce.com",
    "adsterra.com",
    "creative.ak.fbcdn.net",
    "adbrite.com",
    "exponential.com",
    "quantserve.com",
    "scorecardresearch.com",
    "propellerads.com",
    "admedia.net",
    "admedia.com",
    "bidvertiser.com",
    "undertone.com",
    "web.adblade.com",
    "revenuehits.com",
    "infolinks.com",
    "vibrantmedia.com",
    "ads.yahoosmallbusiness.com",
    "ads.yahoo.com",
    "hilltopads.net",
    "clickadu.com",
    "citysex.com",
    "ad-maven.com",
    "propelmedia.com",
    "enginemediaexchange.com",
    "advertisers.adversense.com",
    "a.adtng.com",
    "ads.facebook.com",
    "an.facebook.com",
    "analytics.facebook.com",
    "pixel.facebook.com",
    "ads.youtube.com",
    "youtube.cleverads.vn",
    "ads-twitter.com",
    "ads-api.twitter.com",
    "advertising.twitter.com",
    "ads.linkedin.com",
    "analytics.pointdrive.linkedin.com",
    "ads.reddit.com",
    "d.reddit.com",
    "rereddit.com",
    "events.redditmedia.com",
    "analytics.tiktok.com",
    "ads.tiktok.com",
    "analytics-sg.tiktok.com",
    "ads-sg.tiktok.com"
];

// Domains imported from the PiHole project. Generated by Update-Pac.ps1, do not edit by hand.
// BEGIN PIHOLE DOMAINS
// 276 domains from Domains-Lite.txt, generated 2026-12-10 20:36
var piholeDomains = {
    "2mdn.net":1,"2o7.net":1,"33across.com":1,"adblade.com":1,"adbrite.com":1,
    "adcolony.com":1,"adform.com":1,"adform.net":1,"adfox.yandex.ru":1,"adfstat.yandex.ru":1,
    "admob.com":1,"adnxs.com":1,"adnxs.net":1,"adroll.com":1,"ads-api.tiktok.com":1,
    "ads-api.twitter.com":1,"ads-dev.pinterest.com":1,"ads-sg.tiktok.com":1,"ads-twitter.com":1,"ads.facebook.com":1,
    "ads.google.com":1,"ads.linkedin.com":1,"ads.pinterest.com":1,"ads.reddit.com":1,"ads.tiktok.com":1,
    "ads.yahoo.com":1,"ads.yap.yahoo.com":1,"ads.youtube.com":1,"adsafeprotected.com":1,"adscale.com":1,
    "adsdk.yandex.ru":1,"adserver.yahoo.com":1,"adservice.google.co.in":1,"adservice.google.com":1,"adsfs.oppomobile.com":1,
    "adsonar.com":1,"adspecs.yahoo.com":1,"adsrv.org":1,"adsrvr.org":1,"adtago.s3.amazonaws.com":1,
    "adtech.de":1,"advertising-api-eu.amazon.com":1,"advertising.twitter.com":1,"advertising.yahoo.com":1,"advice-ads.s3.amazonaws.com":1,
    "adx.ads.oppomobile.com":1,"amazon-adsystem.com":1,"amazonaax.com":1,"amazonclix.com":1,"amplitude.com":1,
    "an.facebook.com":1,"an.yandex.ru":1,"analytics-api.samsunghealthcn.com":1,"analytics-sg.tiktok.com":1,"analytics.facebook.com":1,
    "analytics.oneplus.cn":1,"analytics.pinterest.com":1,"analytics.pointdrive.linkedin.com":1,"analytics.query.yahoo.com":1,"analytics.s3.amazonaws.com":1,
    "analytics.samsungknox.com":1,"analytics.tiktok.com":1,"analytics.twitter.com":1,"analytics.yahoo.com":1,"analytics.youtube.com":1,
    "analyticsengine.s3.amazonaws.com":1,"api-adservices.apple.com":1,"api-hotjar.com":1,"api.ad.xiaomi.com":1,"api.bugsnag.com":1,
    "app.bugsnag.com":1,"app.getsentry.com":1,"appmetrica.yandex.com":1,"appmetrica.yandex.ru":1,"appnexus.com":1,
    "assoc-amazon.com":1,"awaps.yandex.ru":1,"awsync.yandex.ru":1,"bannerflow.com":1,"bdapi-ads.realmemobile.com":1,
    "bdapi-in-ads.realmemobile.com":1,"bidswitch.net":1,"bigdata.ssp.samsung.com":1,"bizible.com":1,"bluekai.com":1,
    "books-analytics-events.apple.com":1,"browser.sentry-cdn.com":1,"bs-meta.yandex.ru":1,"bs.yandex.ru":1,"business-api.tiktok.com":1,
    "byteoversea.com":1,"casalemedia.com":1,"chartbeat.com":1,"ck.ads.oppomobile.com":1,"clck.yandex.ru":1,
    "click.googleanalytics.com":1,"click.oneplus.cn":1,"click.oneplus.com":1,"comet.yahoo.com":1,"comscore.com":1,
    "connect.facebook.net":1,"contentad.com":1,"contextweb.com":1,"crazyegg.com":1,"criteo.com":1,
    "d.reddit.com":1,"data.ads.oppomobile.com":1,"data.mistat.india.xiaomi.com":1,"data.mistat.intl.xiaomi.com":1,"data.mistat.rus.xiaomi.com":1,
    "data.mistat.xiaomi.com":1,"demdex.net":1,"displayads.com":1,"doubleclick.net":1,"doubleverify.com":1,
    "eloqua.com":1,"events.hotjar.io":1,"events.reddit.com":1,"events.redditmedia.com":1,"exelate.com":1,
    "exoclick.com":1,"exosrv.com":1,"exoticads.com":1,"extmaps-api.yandex.net":1,"eyeota.net":1,
    "fastclick.com":1,"fastclick.net":1,"flurry.com":1,"freshmarketer.com":1,"fullstory.com":1,
    "ganon.yahoo.com":1,"gemini.yahoo.com":1,"geo.yahoo.com":1,"globalapi.ad.xiaomi.com":1,"google-analytics.com":1,
    "googleadservices.com":1,"googlesyndication.com":1,"googletagmanager.com":1,"googletagservices.com":1,"grs.hicloud.com":1,
    "heap.io":1,"hotjar-analytics.com":1,"hotjar.com":1,"hubspot.com":1,"iadsdk.apple.com":1,
    "indexww.com":1,"informer.yandex.ru":1,"inmobi.com":1,"inspectlet.com":1,"iot-eu-logser.realme.com":1,
    "iot-logser.realme.com":1,"juicyads.com":1,"kiks.yandex.ru":1,"kissmetrics.com":1,"krux.com":1,
    "lijit.com":1,"liveintent.com":1,"log.fc.yahoo.com":1,"log.pinterest.com":1,"logbak.hicloud.com":1,
    "loggly.com":1,"logservice.hicloud.com":1,"logservice1.hicloud.com":1,"luckyorange.com":1,"luckyorange.net":1,
    "m.yap.yahoo.com":1,"magsrv.com":1,"marketingsolutions.yahoo.com":1,"marketo.com":1,"mathtag.com":1,
    "mc.yandex.ru":1,"media.net":1,"metrics.apple.com":1,"metrics.data.hicloud.com":1,"metrics.icloud.com":1,
    "metrics.mzstatic.com":1,"metrics2.data.hicloud.com":1,"metrika.yandex.ru":1,"mgid.com":1,"mixpanel.com":1,
    "moatads.com":1,"mookie1.com":1,"mouseflow.com":1,"nativeads.com":1,"newrelic.com":1,
    "nexac.com":1,"nmetrics.samsung.com":1,"notes-analytics-events.apple.com":1,"notify.bugsnag.com":1,"nr-data.net":1,
    "offerwall.yandex.net":1,"omniture.com":1,"onesignal.com":1,"open.oneplus.net":1,"openx.net":1,
    "optimizely.com":1,"outbrain.com":1,"padsdel.com":1,"pardot.com":1,"partnerads.ysm.yahoo.com":1,
    "pclick.yahoo.com":1,"pingdom.net":1,"pixel.facebook.com":1,"pixel.reddit.com":1,"pubmatic.com":1,
    "pushwoosh.com":1,"quantcast.com":1,"quantserve.com":1,"realsrv.com":1,"rereddit.com":1,
    "revcontent.com":1,"rfihub.com":1,"rlcdn.com":1,"rubiconproject.com":1,"rubiconproject.net":1,
    "samsungadhub.com":1,"samsungads.com":1,"sascdn.com":1,"scorecardresearch.com":1,"sdkconfig.ad.intl.xiaomi.com":1,
    "sdkconfig.ad.xiaomi.com":1,"securemetrics.apple.com":1,"segment.com":1,"segment.io":1,"serving-sys.com":1,
    "sessions.bugsnag.com":1,"share.yandex.ru":1,"sharethrough.com":1,"simpli.fi":1,"sitescout.com":1,
    "smartadserver.com":1,"smetrics.samsung.com":1,"sovrn.com":1,"spotxchange.com":1,"springserve.com":1,
    "stats.wp.com":1,"stocks-analytics-events.apple.com":1,"supportmetrics.apple.com":1,"taboola.com":1,"tapad.com":1,
    "teads.tv":1,"tealiumiq.com":1,"tidaltv.com":1,"tracking.intl.miui.com":1,"tracking.miui.com":1,
    "tracking.rus.miui.com":1,"tradedesk.com":1,"trafficjunky.com":1,"trafficjunky.net":1,"trafficstars.com":1,
    "treasuredata.com":1,"triplelift.com":1,"trk.pinterest.com":1,"trk2.pinterest.com":1,"tsyndicate.com":1,
    "turn.com":1,"tynt.com":1,"udcm.yahoo.com":1,"undertone.com":1,"unityads.unity3d.com":1,
    "video-stats.video.google.com":1,"visualwebsiteoptimizer.com":1,"vungle.com":1,"w55c.net":1,"weather-analytics-events.apple.com":1,
    "weborama.com":1,"webtrends.com":1,"widgets.pinterest.com":1,"yahooinc.com":1,"yandexadexchange.net":1,
    "yieldmo.com":1,"youtube.cleverads.vn":1,"youtubeads.googleapis.com":1,"zemanta.com":1,"zergnet.com":1,
    "zqtk.net":1
};
// END PIHOLE DOMAINS

// True if host or any parent domain (a.b.com -> b.com) is in piholeDomains
function inPiholeList(host) {
    var h = host;
    while (h.indexOf(".") !== -1) {
        if (piholeDomains.hasOwnProperty(h)) {
            return true;
        }
        h = h.substring(h.indexOf(".") + 1);
    }
    return false;
}

// Main Proxy Auto-Configuration Function
function FindProxyForURL(url, host) {
    // Convert inputs to lowercase for case-insensitive matching
    host = host.toLowerCase();
    url = url.toLowerCase();

    // Debugging output (if enabled)
    if (debug) {
        alert("Checking...\nURL: " + url + "\nHost: " + host);
    }

    // Toggle ad-blocking on/off via special URLs
    if (host === "antiad.on") {
        isEnabled = 1;
        if (debug) alert("Ad-blocking enabled");
        return blackhole;
    } else if (host === "antiad.off") {
        isEnabled = 0;
        if (debug) alert("Ad-blocking disabled");
        return blackhole;
    }

    // If ad-blocking is disabled, pass all traffic
    if (!isEnabled) {
        return normal;
    }

    // Local network bypass (e.g., LAN, loopback)
    if (isPlainHostName(host) ||
        shExpMatch(host, "10.*") ||
        shExpMatch(host, "172.16.*") ||
        shExpMatch(host, "192.168.*") ||
        shExpMatch(host, "127.*") ||
        dnsDomainIs(host, ".local")) {
        return normal;
    }

    // Whitelist check: Allow explicitly whitelisted domains
    for (var i = 0; i < whitelist.length; i++) {
        if (shExpMatch(host, whitelist[i])) {
            if (debug) alert("Whitelisted: " + host);
            return normal;
        }
    }

    // Ad-blocking and XSS-blocking logic
    if (
        // Match ad-related domains
        adDomainRegex.test(host) ||
        // Match ad-related URL patterns or URLs containing "xss"
        adUrlRegex.test(url) ||
        // Match common ad subdomains
        adSubdomainRegex.test(host) ||
        // Match web bugs and Flash ads
        adWebBugRegex.test(url) ||
        // Match explicitly blacklisted domains
        blacklist.indexOf(host) !== -1 ||
        // Match domains imported from PiHole (including subdomains)
        inPiholeList(host)
    ) {
        if (debug) alert("Blocked...\nURL: " + url + "\nHost: " + host);
        return blackhole;
    }

    // Default: Pass through all non-matching traffic
    if (debug) alert("Not Blocked...\nURL: " + url + "\nHost: " + host);
    return normal;
}

// Initial load notification (if debugging is enabled)
if (debug) {
    alert("Ad-blocking PAC file loaded, isEnabled = " + isEnabled);

}
