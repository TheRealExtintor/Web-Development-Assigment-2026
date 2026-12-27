var assets = [
    "./Pages/index.html",
    "./Pages/404.html",
    "./Pages/503.html",
    "./Pages/ADG.html",
    "./Pages/Collatz.html",
    "./Pages/contact.html",
    "./Pages/projects.html",
    "./Pages/login.html",
    "./StyleSheets/contact.css",
    "./StyleSheets/style.css",
    "./StyleSheets/stylelogin.css",
    "./JS/contact.js",
    "./JS/Redirect.js",
    "./JS/app.js",
    "./Media/Animation_gif_Code.gif",
    "./Media/Collatz_Gif.gif",
    "./Media/FDPA.png",
    "./Media/Forest.png",
]

self.addEventListener("install", function(installEvent){
    installEvent.waitUntil(
        caches.open("my-test-pwa").then(function(cache) {
            cache.addAll(assets)
        })
    )
})

self.addEventListener("fetch", function(fetchEvent){
    fetchEvent.respondWith(
        caches.match(fetchEvent.request).then(function(res) {
            return res || fetch(fetchEvent.request)
        })
    )
})