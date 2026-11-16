package io.github.phocorin121.prankscreen

import java.net.URI

object LocalContentPolicy {
    const val HOST = "appassets.androidplatform.net"
    const val START_URL = "https://appassets.androidplatform.net/assets/web/index.html"

    fun isLocalAsset(url: String?): Boolean = try {
        val uri = URI(url ?: "")
        val path = uri.path.orEmpty()
        uri.scheme.equals("https", true) && uri.host.equals(HOST, true) &&
            uri.port == -1 && uri.userInfo == null && uri.rawQuery == null &&
            path.startsWith("/assets/web/") && path.split('/').none { it == "." || it == ".." }
    } catch (_: Exception) {
        false
    }

    fun isMainPage(url: String?): Boolean = isLocalAsset(url) &&
        runCatching { URI(url).path == "/assets/web/index.html" }.getOrDefault(false)
}
