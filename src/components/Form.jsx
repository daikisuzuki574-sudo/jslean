import { useState } from "react";

export default function MessageForm() {
  //文字管理state
  const [message, setMessage] = useState("");

  //送信ボタンが押されたの処理
  const handleSubmit = async (e) => {
    e.preventDefault(); //画面が勝手にリロード（404画面に遷移）するのを防ぐ
    try {
      const response = await fetch("http://localhost:3000/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json", // JSON形式で送るという宣言
        },
        body: JSON.stringify({ message: message }),
      });

      if (response.ok) {
        alert("サーバーに保存されました。");
        setMessage("");
      }
    } catch (erro) {
      console.error("送信エラー:", erro);
    }
  };
  return (
    <div style={{ padding: "20px", maxWidth: "400px" }}>
      <h1>ホーム画面</h1>
      <p>メッセージを送信すると、Node.jsサーバーが受け取って保存します。</p>
      <form onSubmit={handleSubmit}>
        <input 
        type="text" 
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="ここに文字を入力してください"
        required
        id="" 
        />
        <button type="submit">送信する</button>
      </form>
    </div>
  );
}
