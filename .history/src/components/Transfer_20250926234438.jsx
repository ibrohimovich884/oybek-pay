import React, { useState } from "react";

export default function Transfer() {
  const [senderId, setSenderId] = useState("");
  const [recipientId, setRecipientId] = useState("");
  const [amount, setAmount] = useState("");

  const makeTransfer = async () => {
    if (!senderId || !recipientId || !amount) return alert("Maydonlarni to‘ldir!");

    const res = await fetch("http://localhost:3000/transfers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sender_id: parseInt(senderId),
        recipient_id: parseInt(recipientId),
        amount: parseFloat(amount),
      }),
    });

    if (res.ok) {
      const data = await res.json();
      alert(`✅ Transfer: ${data.amount} so‘m`);
    } else {
      const err = await res.json();
      alert("❌ Xato: " + err.error);
    }
  };

  return (
    <div>
      <h2>💸 Pul o‘tkazish</h2>
      <input
        type="number"
        placeholder="Sender ID"
        value={senderId}
        onChange={(e) => setSenderId(e.target.value)}
      />
      <input
        type="number"
        placeholder="Recipient ID"
        value={recipientId}
        onChange={(e) => setRecipientId(e.target.value)}
      />
      <input
        type="number"
        placeholder="Miqdor"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <button onClick={makeTransfer}>Yuborish</button>
    </div>
  );
}
