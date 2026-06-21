import { Router } from "express";
import { db, contactMessagesTable } from "@workspace/db";
import { SubmitContactBody } from "@workspace/api-zod";

const router = Router();

router.post("/contact", async (req, res) => {
  const parsed = SubmitContactBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input", details: parsed.error.issues });
    return;
  }

  const data = parsed.data;

  const [message] = await db
    .insert(contactMessagesTable)
    .values({
      name: data.name,
      mobile: data.mobile,
      email: data.email ?? null,
      subject: data.subject ?? null,
      message: data.message,
    })
    .returning();

  res.status(201).json({
    ...message,
    createdAt: message.createdAt.toISOString(),
  });
});

export default router;
