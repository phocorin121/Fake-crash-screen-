package io.github.phocorin121.prankscreen

import android.annotation.SuppressLint
import android.app.Activity
import android.content.ActivityNotFoundException
import android.content.Intent
import android.content.res.Configuration
import android.graphics.Color
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.VibrationEffect
import android.os.Vibrator
import android.os.VibratorManager
import android.view.Gravity
import android.view.View
import android.webkit.ConsoleMessage
import android.webkit.JavascriptInterface
import android.webkit.PermissionRequest
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceError
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Button
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.TextView
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.OnBackPressedCallback
import androidx.activity.SystemBarStyle
import androidx.activity.enableEdgeToEdge
import androidx.activity.result.contract.ActivityResultContracts
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import androidx.webkit.WebViewAssetLoader
import java.io.ByteArrayInputStream
import java.util.Locale

class MainActivity : ComponentActivity() {
    private lateinit var webView: WebView
    private lateinit var errorPanel: View
    private var fileCallback: ValueCallback<Array<Uri>>? = null
    @Volatile private var webLanguage: String = Locale.getDefault().language
    private val filePicker = registerForActivityResult(ActivityResultContracts.StartActivityForResult()) { result ->
        val callback = fileCallback
        fileCallback = null
        val uri = result.data?.data
        val valid = result.resultCode == Activity.RESULT_OK && uri?.scheme == "content" &&
            runCatching { contentResolver.getType(uri)?.startsWith("image/") == true }.getOrDefault(false)
        callback?.onReceiveValue(if (valid && uri != null) arrayOf(uri) else null)
    }

    @SuppressLint("SetJavaScriptEnabled") // Only the packaged, origin-locked application is executed.
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val background = Color.rgb(11, 14, 25)
        enableEdgeToEdge(SystemBarStyle.dark(background), SystemBarStyle.dark(background))
        val root = FrameLayout(this).apply { setBackgroundColor(background) }
        webView = WebView(this).apply {
            id = R.id.web_view
            setBackgroundColor(background)
            settings.apply {
                javaScriptEnabled = true
                domStorageEnabled = true
                allowFileAccess = false
                allowContentAccess = false
                mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
                javaScriptCanOpenWindowsAutomatically = false
                setSupportMultipleWindows(false)
                mediaPlaybackRequiresUserGesture = true
            }
            isLongClickable = false
            setOnLongClickListener { true }
        }
        WebView.setWebContentsDebuggingEnabled(BuildConfig.DEBUG)
        root.addView(webView, FrameLayout.LayoutParams(-1, -1))
        errorPanel = createErrorPanel()
        root.addView(errorPanel, FrameLayout.LayoutParams(-1, -1))
        setContentView(root)
        ViewCompat.setOnApplyWindowInsetsListener(root) { view, insets ->
            val safe = insets.getInsets(WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.displayCutout() or WindowInsetsCompat.Type.ime())
            view.setPadding(safe.left, safe.top, safe.right, safe.bottom)
            WindowInsetsCompat.CONSUMED
        }
        ViewCompat.requestApplyInsets(root)

        val loader = WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()
        webView.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest): WebResourceResponse {
                if (!LocalContentPolicy.isLocalAsset(request.url.toString())) return blockedResponse()
                return loader.shouldInterceptRequest(request.url)?.apply {
                    if (mimeType == "text/html") responseHeaders = mapOf(
                        "Content-Security-Policy" to "default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; media-src 'self' blob: data:; connect-src 'none'; frame-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'",
                        "Cache-Control" to "no-store"
                    )
                } ?: blockedResponse()
            }

            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean =
                !LocalContentPolicy.isMainPage(request.url.toString())

            override fun onReceivedError(view: WebView, request: WebResourceRequest, error: WebResourceError) {
                if (request.isForMainFrame) showLoadError()
            }

            override fun onReceivedHttpError(view: WebView, request: WebResourceRequest, response: WebResourceResponse) {
                if (request.isForMainFrame && response.statusCode >= 400) showLoadError()
            }

            override fun onPageFinished(view: WebView, url: String) {
                if (!LocalContentPolicy.isMainPage(url)) return
                view.evaluateJavascript("!!document.getElementById('app') && document.getElementById('app').children.length > 0") { ready ->
                    if (ready == "true") {
                        errorPanel.visibility = View.GONE
                        webView.visibility = View.VISIBLE
                    } else showLoadError()
                }
            }
        }
        webView.webChromeClient = object : WebChromeClient() {
            override fun onShowFileChooser(view: WebView, callback: ValueCallback<Array<Uri>>, params: FileChooserParams): Boolean {
                if (!LocalContentPolicy.isMainPage(view.url)) return false
                fileCallback?.onReceiveValue(null)
                fileCallback = callback
                return try {
                    filePicker.launch(Intent(Intent.ACTION_OPEN_DOCUMENT).apply {
                        addCategory(Intent.CATEGORY_OPENABLE)
                        type = "image/*"
                        addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                    })
                    true
                } catch (_: ActivityNotFoundException) {
                    fileCallback = null
                    callback.onReceiveValue(null)
                    Toast.makeText(this@MainActivity, localized(webLanguage).getString(R.string.photo_error), Toast.LENGTH_LONG).show()
                    true
                }
            }

            override fun onPermissionRequest(request: PermissionRequest) = request.deny()

            override fun onConsoleMessage(message: ConsoleMessage): Boolean {
                if (BuildConfig.DEBUG && message.messageLevel() == ConsoleMessage.MessageLevel.ERROR) {
                    android.util.Log.e("PrankScreenJS", message.message())
                }
                return true
            }
        }
        webView.addJavascriptInterface(AndroidHost(), "AndroidHost")
        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                webView.evaluateJavascript("typeof handleAppBack === 'function' && handleAppBack()") { handled ->
                    if (handled != "true" && !isFinishing) finish()
                }
            }
        })
        if (savedInstanceState == null || webView.restoreState(savedInstanceState) == null) webView.loadUrl(LocalContentPolicy.START_URL)
    }

    private fun createErrorPanel(): View = LinearLayout(this).apply {
        orientation = LinearLayout.VERTICAL
        gravity = Gravity.CENTER
        setPadding(32, 32, 32, 32)
        setBackgroundColor(Color.rgb(11, 14, 25))
        visibility = View.GONE
        addView(TextView(this@MainActivity).apply { setText(R.string.load_error); setTextColor(Color.WHITE); textSize = 16f })
        addView(Button(this@MainActivity).apply {
            setText(R.string.retry)
            setOnClickListener { webView.loadUrl(LocalContentPolicy.START_URL) }
        })
    }

    private fun showLoadError() { errorPanel.visibility = View.VISIBLE; webView.visibility = View.INVISIBLE }

    private fun blockedResponse() = WebResourceResponse(
        "text/plain", "UTF-8", 403, "Blocked", mapOf("Cache-Control" to "no-store"), ByteArrayInputStream(byteArrayOf())
    )

    private fun localized(language: String): android.content.Context {
        val config = Configuration(resources.configuration)
        config.setLocale(Locale(if (language == "ja") "ja" else "en"))
        return createConfigurationContext(config)
    }

    inner class AndroidHost {
        @JavascriptInterface
        fun setLanguage(language: String) { webLanguage = if (language == "ja") "ja" else "en" }

        @JavascriptInterface
        fun shareApp(language: String) = runOnUiThread {
            if (!LocalContentPolicy.isMainPage(webView.url)) return@runOnUiThread
            val context = localized(language)
            try {
                startActivity(Intent.createChooser(Intent(Intent.ACTION_SEND).apply {
                    type = "text/plain"
                    putExtra(Intent.EXTRA_SUBJECT, context.getString(R.string.app_name))
                    putExtra(Intent.EXTRA_TEXT, SharePolicy.text(context.getString(R.string.share_description), BuildConfig.SHARE_URL))
                }, context.getString(R.string.share_title)))
            } catch (_: ActivityNotFoundException) {
                Toast.makeText(this@MainActivity, context.getString(R.string.share_error), Toast.LENGTH_LONG).show()
            }
        }

        @JavascriptInterface
        fun vibrate(milliseconds: Int) = runOnUiThread {
            if (!LocalContentPolicy.isMainPage(webView.url)) return@runOnUiThread
            val vibrator = if (Build.VERSION.SDK_INT >= 31) getSystemService(VibratorManager::class.java).defaultVibrator
                else @Suppress("DEPRECATION") (getSystemService(VIBRATOR_SERVICE) as Vibrator)
            if (vibrator.hasVibrator()) vibrator.vibrate(VibrationEffect.createOneShot(milliseconds.coerceIn(10, 200).toLong(), VibrationEffect.DEFAULT_AMPLITUDE))
        }
    }

    override fun onSaveInstanceState(outState: Bundle) { webView.saveState(outState); super.onSaveInstanceState(outState) }
    override fun onPause() { webView.onPause(); webView.pauseTimers(); super.onPause() }
    override fun onResume() { super.onResume(); if (::webView.isInitialized) { webView.resumeTimers(); webView.onResume() } }
    override fun onDestroy() {
        fileCallback?.onReceiveValue(null)
        fileCallback = null
        webView.removeJavascriptInterface("AndroidHost")
        webView.stopLoading()
        webView.destroy()
        super.onDestroy()
    }
}
