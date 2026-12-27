# Live2D Desktop App — 日本語ガイド

**手元のLive2Dモデルを、作業中のデスクトップに。**

[English / 全セットアップ](../README.md) · [macOS配布手順](macos-release.md)

ElectronとReactで作られた、透明・最前面のデスクトップウィンドウです。ドラッグ移動、拡大率と不透明度の調整、クリック透過、トレイ操作、設定の保存を実装しています。

## 起動前に必要なもの

1. Node.js 22（`.nvmrc`）とnpm。
2. モデルのCubism版に対応したLive2Dランタイム。SDKから取得し、`src/renderer/public/lib/` に配置します。[配置方法](../src/renderer/public/lib/README.md)。
3. 利用権のあるローカルモデル。初回のライブラリは空です。

[英語READMEのSetup](../README.md#-setup-first-time-only)で取得・依存導入後、`npm run dev` で起動し、Import modelからモデルを読み込みます。モデルの参照ファイルも必要です。macOSはモデルJSONまたはフォルダー、Windows/Linuxはフォルダーを選択します。

## 操作

- キャラクターをドラッグして移動。短いクリックはタップモーションです。
- 設定パネルでモデル、Scale、Opacityを変更できます。
- 最前面はPinned、クリック透過は幽霊ボタンまたはトレイから切り替えます。
- 透過解除はボタン、トレイ、またはショートカット（macOS: ⌘⇧L、他: Ctrl+Shift+L）を使います。

## 制約

ランタイムとモデルの利用・再配布条件は別々に確認してください。このリポジトリはキャラクターの権利を付与しません。図は概念図で、同梱キャラクターや実画面ではありません。

macOSを主対象とし、Windows/Linux向けビルドコマンドもあります。OS固有の透過、トレイ、ショートカット、署名なし配布の動作は実環境で確認が必要です。テストは実Live2D素材を使わず、特定モデルや全OSでの実動作を保証しません。詳細は[Build / Checks / Troubleshooting](../README.md)を参照してください。
