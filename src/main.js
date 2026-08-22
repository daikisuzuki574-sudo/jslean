// src/main.js
// 🌟 自作ファイルをインポートするときは「./」や「.js」の拡張子が必須です
import multiply, { add, subtract } from './math.js';

console.log("=== 📦 Node.js モジュールシステムの学習 ===");

// 名前付きエクスポートの実行
console.log("足し算 (add):", add(5, 3));
console.log("引き算 (subtract):", subtract(5, 3));

// デフォルトエクスポートの実行（{} なしでインポートしたもの）
console.log("掛け算 (multiply):", multiply(5, 3));
