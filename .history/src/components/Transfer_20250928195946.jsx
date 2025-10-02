import React, { useState } from "react";

export default function Transfer() {
  const [senderId, setSenderId] = useState("");
  const [recipientId, setRecipientId] = useState("");
  const [amount, setAmount] = useState("");

  const makeTransfer = async () => {
    if (!senderId || !recipientId || !amount)
      return alert("Maydonlarni to‘ldir!");

    const token = localStorage.getItem("token"); // 🔑 login paytida saqlangan token
    if (!token) { 
      return alert("❌ Avval login qiling!");
    }

    const res = await fetch("http://localhost:3000/transfers", { 
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`, // ✅ tokenni yuborish
      },
      body: JSON.stringify({
        sender_id: parseInt(senderId),
        recipient_id: parseInt(recipientId),
        amount: parseFloat(amount),
      }),
    });

    const data = await res.json();

    if (res.ok) {
      alert(`✅ Transfer: ${data.amount} so‘m`);
    } else {
      alert("❌ Xato: " + (data.error || "transfer failed"));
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
