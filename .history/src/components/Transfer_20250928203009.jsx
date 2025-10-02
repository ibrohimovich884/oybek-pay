// routes/transfers.js
import express from "express";
import client from "../db.js";
import { authenticateToken } from "../utils/authMiddleware.js";

const router = express.Router();

router.post("/", authenticateToken, async (req, res) => {
  const sender_id = req.user && req.user.id;
  const { recipient_id, amount } = req.body;

  // Basic validation
  if (!recipient_id || amount === undefined || amount === null) {
    return res.status(400).json({ error: "recipient_id and amount are required" });
  }
  const parsedAmount = Number(amount);
  if (isNaN(parsedAmount) || parsedAmount <= 0) {
    return res.status(400).json({ error: "amount must be a positive number" });
  }

  if (!sender_id) {
    return res.status(401).json({ error: "No sender found in token" });
  }
  if (recipient_id === sender_id) {
    return res.status(400).json({ error: "Cannot send to yourself" });
  }

  try {
    await client.query("BEGIN");

    const first = Math.min(sender_id, recipient_id);
    const second = Math.max(sender_id, recipient_id);

    // Lock rows to avoid race conditions
    const r1 = await client.query("SELECT id, balance FROM users WHERE id=$1 FOR UPDATE", [first]);
    const r2 = (second !== first) ? await client.query("SELECT id, balance FROM users WHERE id=$1 FOR UPDATE", [second]) : null;

    const rows = [];
    if (r1.rows.length) rows.push(r1.rows[0]);
    if (r2 && r2.rows.length) rows.push(r2.rows[0]);

    const senderRow = rows.find(r => r.id === sender_id);
    const recipientRow = rows.find(r => r.id === recipient_id);

    if (!senderRow) {
      await client.query("ROLLBACK");
      return res.status(404).json({ error: "Sender not found" });
    }
    if (!recipientRow) {
      await client.query("ROLLBACK");
      return res.status(404).json({ error: "Recipient not found" });
    }

    // Ensure numeric comparison
    const senderBalance = Number(senderRow.balance);
    if (senderBalance < parsedAmount) {
      await client.query("ROLLBACK");
      return res.status(400).json({ error: "Not enough balance" });
    }

    // Perform updates
    await client.query("UPDATE users SET balance = balance - $1 WHERE id = $2", [parsedAmount, sender_id]);
    await client.query("UPDATE users SET balance = balance + $1 WHERE id = $2", [parsedAmount, recipient_id]);

    const transferResult = await client.query(
      "INSERT INTO transfers(sender_id, recipient_id, amount) VALUES($1, $2, $3) RETURNING *",
      [sender_id, recipient_id, parsedAmount]
    );

    await client.query("COMMIT");
    return res.json(transferResult.rows[0]);

  } catch (err) {
    await client.query("ROLLBACK");
    console.error("Transfer error:", err);
    // return more useful error message to frontend (but avoid leaking internals)
    return res.status(500).json({ error: "Transaction failed", detail: err.message });
  }
});

export default router;
