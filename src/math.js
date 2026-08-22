
// 1. 名前付きエクスポート（通常の関数を個別に公開）
export function add(a, b) {
  return a + b;
}

export function subtract(a, b) {
  return a - b;
}
// 2. デフォルトエクスポート（このファイルの「主役」を1つだけ公開）
export default function multiply(a, b) {
  return a * b;
}
