import React, { useState } from "react";
import "../styles/transfer.css"; // CSS fayl

export default function Transfer() {
  const [senderId, setSenderId] = useState("");
  const [recipientId, setRecipientId] = useState("");
  const [amount, setAmount] = useState("");

  const makeTransfer = async () => {
    if (!senderId || !recipientId || !amount) {
      return alert("Maydonlarni to‘ldiring!");
    }

    const token = localStorage.getItem("token");
    if (!token) {
      return alert("❌ Avval login qiling!");
    }

    try {
      const res = await fetch("http://localhost:3000/transfers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({
          sender_id: Number(senderId),
          recipient_id: Number(recipientId),
          amount: Number(amount),
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert(`✅ ${data.amount} so‘m o‘tkazildi`);
        setSenderId("");
        setRecipientId("");
        setAmount("");
      } else {
        alert("❌ Xato: " + (data.error || "Transfer amalga oshmadi"));
      }
    } catch (err) {
      console.error("Transfer error:", err);
      alert("❌ Tarmoq xatosi");
    }
  };

  return (
    <div className="transfer-container">
      <h2 className="transfer-title">💸 Pul o‘tkazish</h2>
      <input
        type="number"
        placeholder="Jo‘natuvchi ID"
        value={senderId}
        onChange={(e) => setSenderId(e.target.value)}
        className="transfer-input"
      />
      <input
        type="number"
        placeholder="Qabul qiluvchi ID"
        value={recipientId}
        onChange={(e) => setRecipientId(e.target.value)}
        className="transfer-input"
      />
      <input
        type="number"
        placeholder="Miqdor"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="transfer-input"
      />
      <button onClick={makeTransfer} className="transfer-btn">
        Yuborish
      </button>
    </div>
  );
}
