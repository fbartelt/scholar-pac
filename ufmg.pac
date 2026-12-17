function FindProxyForURL(url, host)
{
// variable strings to return
var proxy_yes = "PROXY 150.164.255.201:3128";
var proxy_no = "DIRECT";
if (shExpMatch(url, "http*://ieeexplore.ieee.org*")) { return proxy_yes; }
if (shExpMatch(url, "http*://dl.acm.org*")) { return proxy_yes; }
if (shExpMatch(url, "http*://*.springer.com*")) { return proxy_yes; }
if (shExpMatch(url, "http*://*.computersinbiologyandmedicine.com*")) { return proxy_yes; }
if (shExpMatch(url, "http*://*.sciencedirect.com*")) { return proxy_yes; }
if (shExpMatch(url, "http*://*.safaribooksonline.com*")) { return proxy_yes; }
if (shExpMatch(url, "http*://*.wiley.com*")) { return proxy_yes; }
if (shExpMatch(url, "http*://*.computer.org*")) { return proxy_yes; }
if (shExpMatch(url, "http*://*.webofknowledge.com*")) { return proxy_yes; }
if (shExpMatch(url, "http*://*.sagepub.com*")) { return proxy_yes; }
if (shExpMatch(url, "http*://*.jstor.org*")) { return proxy_yes; }
// ----- Add some from CAPES list -----
if (shExpMatch(url, "http*://*.tandfonline.com*")) { return proxy_yes; }
if (shExpMatch(url, "http*://*.asmedigitalcollection.asme.org*")) { return proxy_yes; }
if (shExpMatch(url, "http*://*.worldscientific.com*")) { return proxy_yes; }
if (shExpMatch(url, "http*://*.iop.org*")) { return proxy_yes; }
if (shExpMatch(url, "http*://*.oup.com*")) { return proxy_yes; }
if (shExpMatch(url, "http*://*.aip.org*")) { return proxy_yes; }
if (shExpMatch(url, "http*://*.emerald.com*")) { return proxy_yes; }
// ----- Possibly can be covered in the future
if (shExpMatch(url, "http*://*.ams.org*")) { return proxy_yes; }
if (shExpMatch(url, "http*://*.siam.org*")) { return proxy_yes; } // Covered through JSTOR
// --------------------------------------------------
// Proxy anything else
return proxy_no;
}
