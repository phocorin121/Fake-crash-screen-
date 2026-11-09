# Prank Screen — Web prototype v9

28種類の虫を写真調の透過素材に差し替え、動きと画面の見え方を改善したWeb試作品です。

## 開く

このリポジトリをダウンロードし、`index.html` をブラウザーで開いてください。隣の `arthropods.js`、`glass.js` と `assets` フォルダーも必要です。外部画像やCDNへの実行時アクセスはなく、この方法はオフラインでも動作します。

Node.js がある場合は、リポジトリで次のコマンドを実行しても開けます。

```sh
node tools/serve.cjs
```

[Web試作品を開く](http://127.0.0.1:4173)（サーバー起動中のみ）。ホームの「虫が歩く」から、28種類・混合・数・速度・表示サイズを選べます。上部の図は形を確認する拡大図で、実際の演出には選択したサイズを使用します。

タップで近くの虫が逃げます。演出画面の同じ場所を2秒長押しするとプレビューへ戻ります。小さな指の揺れは許容し、スワイプでは終了しません。PCでは Escape でも戻れます。

「演出の背景」は明るい画面・暗い画面・この画面の上・写真を選べます。「背景に使う画像を選ぶ」から自分の写真やスクリーンショットを読み込むと、その上に虫や画面効果が重なります。画像はブラウザー内に保存され、サーバーへアップロードされません。演出中のリセットボタンとデモの透かしは削除しました。やり直す場合は長押しで戻って再開始してください。

虫・画面割れ・穴の素材は実物の採集写真ではなく、このプロジェクト用にAI生成した写真調の画像です。[生成条件と最終プロンプト](assets/GENERATION_PROMPTS.md)を記録しています。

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
