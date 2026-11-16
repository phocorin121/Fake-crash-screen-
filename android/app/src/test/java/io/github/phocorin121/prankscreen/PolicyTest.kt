package io.github.phocorin121.prankscreen

import org.junit.Assert.*
import org.junit.Test

class PolicyTest {
    @Test fun packagedMainPageIsAllowed() = assertTrue(LocalContentPolicy.isMainPage(LocalContentPolicy.START_URL))
    @Test fun packagedImagesAreAllowed() = assertTrue(LocalContentPolicy.isLocalAsset("https://appassets.androidplatform.net/assets/web/assets/animals-feed.webp"))
    @Test fun externalSitesAreBlocked() = assertFalse(LocalContentPolicy.isLocalAsset("https://example.org/assets/web/index.html"))
    @Test fun fileUrlsAreBlocked() = assertFalse(LocalContentPolicy.isLocalAsset("file:///android_asset/web/index.html"))
    @Test fun unsafeProtocolsAreBlocked() {
        listOf("http://appassets.androidplatform.net/assets/web/index.html", "javascript:alert(1)", "data:text/html,x").forEach { assertFalse(LocalContentPolicy.isLocalAsset(it)) }
    }
    @Test fun pathTraversalIsBlocked() {
        listOf("/assets/web/../private", "/assets/web/%2e%2e/private", "/assets/web/./index.html").forEach { assertFalse(LocalContentPolicy.isLocalAsset("https://appassets.androidplatform.net$it")) }
    }
    @Test fun alteredAuthorityAndQueriesAreBlocked() {
        listOf("https://user@appassets.androidplatform.net/assets/web/index.html", "https://appassets.androidplatform.net:444/assets/web/index.html", "${LocalContentPolicy.START_URL}?remote=1").forEach { assertFalse(LocalContentPolicy.isLocalAsset(it)) }
    }
    @Test fun onlyMainHtmlCanOwnTheBridge() = assertFalse(LocalContentPolicy.isMainPage("https://appassets.androidplatform.net/assets/web/explore.js"))
    @Test fun missingShareUrlDoesNotInventOne() = assertEquals("Prank Screen", SharePolicy.text("Prank Screen", ""))
    @Test fun validPublicHttpsLinkCanBeShared() = assertEquals("App\nhttps://github.com/phocorin121/Fake-crash-screen-", SharePolicy.text("App", "https://github.com/phocorin121/Fake-crash-screen-"))
    @Test fun internalAndPlaceholderShareLinksAreRejected() {
        listOf("http://example.org", "file:///tmp/a", "https://localhost/app", "https://127.0.0.1/app", LocalContentPolicy.START_URL, "https://example.com/app", "https://app.invalid").forEach { assertNull(SharePolicy.publicUrl(it)) }
    }
    @Test fun credentialsAreNotIncludedInSharedLinks() = assertNull(SharePolicy.publicUrl("https://user:password@example.org/app"))
}
