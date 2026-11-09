# Prank Screen — Web prototype v9

28種類の虫の関節モデル・動きを改善した、既存Web試作品です。

## 開く

このリポジトリをダウンロードし、`index.html` をブラウザーで開いてください。隣の `arthropods.js` も必要です。外部画像やCDNは使用しないため、この方法はオフラインでも動作します。

Node.js がある場合は、リポジトリで次のコマンドを実行しても開けます。

```sh
node tools/serve.cjs
```

[Web試作品を開く](http://127.0.0.1:4173)（サーバー起動中のみ）。ホームの「虫が歩く」から、28種類・混合・数・速度・表示サイズを選べます。上部の図は形を確認する拡大図で、実際の演出には選択したサイズを使用します。

タップで近くの虫が逃げます。演出画面の同じ場所を2秒長押しするとプレビューへ戻ります。小さな指の揺れは許容し、スワイプでは終了しません。PCでは Escape でも戻れます。

## 検証

```sh
npm install
npx playwright install chromium
npm test
```

既存のWindows Edgeがあればテストはそれを使用します。他のブラウザー実行ファイルは `BROWSER_PATH`、既存のPlaywrightパッケージは `PLAYWRIGHT_MODULE` で指定できます。構文・空白チェックだけなら `node tools/check.cjs` を実行してください。テストは別ポート4174でサーバーを起動・終了します。

- [実装内容・検証結果・制約](docs/VALIDATION.md)
- [ブラウザーテストの実行結果](docs/validation/browser-results.json)
- [全28種類の拡大図](docs/validation/anatomy-gallery.png)
- [素材の出所・ライセンス](ASSET_LICENSES.md)

Android / Kotlin / Compose / APK / AAB は今回の対象外です。実機の性能や発熱は未検証です。
