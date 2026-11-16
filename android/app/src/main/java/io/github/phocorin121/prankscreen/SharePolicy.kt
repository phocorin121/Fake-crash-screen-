package io.github.phocorin121.prankscreen

import java.net.URI

object SharePolicy {
    fun publicUrl(value: String): String? = try {
        val uri = URI(value.trim())
        val host = uri.host.orEmpty().lowercase()
        value.trim().takeIf {
            uri.scheme.equals("https", true) && uri.userInfo == null && host.isNotEmpty() &&
                host !in setOf("localhost", "127.0.0.1", LocalContentPolicy.HOST, "example.com") &&
                !host.endsWith(".invalid") && !host.endsWith(".example")
        }
    } catch (_: Exception) {
        null
    }

    fun text(description: String, configuredUrl: String): String =
        publicUrl(configuredUrl)?.let { "$description\n$it" } ?: description
}
