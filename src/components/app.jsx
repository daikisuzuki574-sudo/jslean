import { useState } from "react";
import MessageForm from "./Form";
import About from "./About";

export default function App() {
  //現在のページを状態を管理する
  const [page, setPage] = useState("home");

  return (
    <div>
      <nav
        style={{ background: "#f0f0f0", padding: "10px", marginBottom: "20px" }}
      >
        <button onClick={() => setPage("home")} style={{ marginRight: "15px" }}>
          ホーム
        </button>
        <button onClick={() => setPage("about")}>会社概要</button>
      </nav>
      {page === "home" ? <MessageForm /> : <About />}
    </div>
  );
}
