package io.github.phocorin121.prankscreen

import android.os.SystemClock
import android.view.MotionEvent
import android.webkit.WebView
import androidx.test.core.app.ActivityScenario
import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import org.junit.After
import org.junit.Assert.*
import org.junit.Before
import org.junit.Test
import org.junit.runner.RunWith
import java.util.concurrent.CountDownLatch
import java.util.concurrent.TimeUnit

@RunWith(AndroidJUnit4::class)
class AndroidSmokeTest {
    private lateinit var scenario: ActivityScenario<MainActivity>
    private val instrumentation get() = InstrumentationRegistry.getInstrumentation()

    @Before fun launch() {
        scenario = ActivityScenario.launch(MainActivity::class.java)
        awaitJs("document.querySelectorAll('[data-id]').length === 18")
        js("lang='ja'; settings={sound:0,vibrate:0,delay:0}; save(); render(); true")
    }

    @After fun close() { scenario.close() }

    private fun js(expression: String): String {
        val latch = CountDownLatch(1)
        var result = ""
        scenario.onActivity { activity ->
            activity.findViewById<WebView>(R.id.web_view).evaluateJavascript("(()=>{$expression})()") {
                result = it
                latch.countDown()
            }
        }
        check(latch.await(15, TimeUnit.SECONDS)) { "JavaScript response timed out: $expression" }
        return result
    }

    private fun awaitJs(expression: String) {
        val deadline = SystemClock.uptimeMillis() + 45000
        while (SystemClock.uptimeMillis() < deadline) {
            if (js("return !!($expression)") == "true") return
            SystemClock.sleep(150)
        }
        fail("Web condition timed out: $expression")
    }

    private fun open(id: String) {
        js("if(selected==='__explore_live')exitExplore(); exit(); selected=null; render(); document.querySelector('[data-id=\"$id\"]').click(); return true")
    }

    private fun back() {
        scenario.onActivity { it.onBackPressedDispatcher.onBackPressed() }
        instrumentation.waitForIdleSync()
    }

    @Test fun packagedContentAndEveryEffectStartOffline() {
        assertEquals("true", js("return location.href==='${LocalContentPolicy.START_URL}' && typeof AndroidHost.shareApp==='function'"))
        val ids = listOf("broken", "hole", "bleed", "glitch", "fog", "green", "pixels", "smudge", "peel", "ghost", "hair", "battery", "backlight", "dust", "bugs-small", "bugs", "bugs-large", "explore")
        for (id in ids) {
            open(id)
            js("document.getElementById('start').click(); return true")
            if (id == "explore") awaitJs("!!document.getElementById('exploreGrid')")
            else awaitJs("running && stage.style.display==='block' && ctx.getImageData(5,150,1,1).data[3]>0")
        }
        assertEquals("28", js("return Arthropods.species.length"))
        for (group in listOf("small", "medium", "large")) {
            open(if (group == "small") "bugs-small" else if (group == "large") "bugs-large" else "bugs")
            assertEquals("true", js("return [...document.querySelectorAll('[data-key^=bugType] option')].filter(o=>!o.value.startsWith('mixed')).length===Arthropods.species.filter(p=>p.group==='$group').length"))
        }
    }

    @Test fun androidBackClosesDialogSubviewEffectAndPreviewInOrder() {
        open("explore")
        js("document.getElementById('start').click(); return true")
        awaitJs("!!document.getElementById('exploreGrid')")
        js("navigateExplore('search'); document.querySelector('[data-feed-action=create]').click(); return true")
        awaitJs("!!document.querySelector('dialog[open]')")
        back()
        awaitJs("!document.querySelector('dialog[open]') && exploreSession.view==='search'")
        back()
        awaitJs("selected==='__explore_live' && exploreSession.view==='home'")
        back()
        awaitJs("selected==='explore'")
        back()
        awaitJs("selected===null")
        open("bleed")
        js("document.getElementById('start').click(); return true")
        awaitJs("running")
        back()
        awaitJs("!running && selected==='bleed'")
        back()
        awaitJs("selected===null")
    }

    @Test fun preferencesAndLocalRecordsSurviveActivityRecreation() {
        js("settings.count=7; settings.speed=1.7; lang='en'; save(); localStorage.setItem('exploreLike:crypto-0','1'); return true")
        scenario.recreate()
        awaitJs("document.querySelectorAll('[data-id]').length===18")
        assertEquals("true", js("return lang==='en' && +settings.count===7 && +settings.speed===1.7 && localStorage.getItem('exploreLike:crypto-0')==='1'"))
    }

    @Test fun realTouchLongPressExitsAfterTwoSeconds() {
        open("bugs")
        js("document.getElementById('start').click(); return true")
        awaitJs("running")
        var x = 0f
        var y = 0f
        scenario.onActivity { activity ->
            val view = activity.findViewById<WebView>(R.id.web_view)
            val position = IntArray(2)
            view.getLocationOnScreen(position)
            x = position[0] + view.width * .5f
            y = position[1] + view.height * .4f
        }
        val down = SystemClock.uptimeMillis()
        instrumentation.sendPointerSync(MotionEvent.obtain(down, down, MotionEvent.ACTION_DOWN, x, y, 0))
        SystemClock.sleep(1600)
        assertEquals("true", js("return running"))
        SystemClock.sleep(650)
        instrumentation.sendPointerSync(MotionEvent.obtain(down, SystemClock.uptimeMillis(), MotionEvent.ACTION_UP, x, y, 0))
        awaitJs("!running && stage.style.display==='none'")
    }
}
