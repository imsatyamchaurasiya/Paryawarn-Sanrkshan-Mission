import { Router } from "express";
import { db, registrationsTable } from "@workspace/db";
import { eq, count } from "drizzle-orm";
import { CreateRegistrationBody, GetRegistrationParams } from "@workspace/api-zod";
import { z } from "zod/v4";

const router = Router();

function generateRegistrationId(level: string): string {
  const prefix = {
    national: "PSM-NAT",
    state: "PSM-ST",
    district: "PSM-DIST",
    block: "PSM-BLK",
  }[level] ?? "PSM";
  const timestamp = Date.now().toString().slice(-6);
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, "0");
  return `${prefix}-${timestamp}${random}`;
}

router.post("/registrations", async (req, res) => {
  const parsed = CreateRegistrationBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input", details: parsed.error.issues });
    return;
  }

  const data = parsed.data;
  const registrationId = generateRegistrationId(data.level);

  const [registration] = await db
    .insert(registrationsTable)
    .values({
      registrationId,
      level: data.level as "national" | "state" | "district" | "block",
      name: data.name,
      fatherOrHusbandName: data.fatherOrHusbandName,
      address: data.address,
      mobile1: data.mobile1,
      mobile2: data.mobile2 ?? null,
      whatsapp: data.whatsapp ?? null,
      education: data.education,
      experience: data.experience ?? null,
      aadhaar: data.aadhaar ?? null,
      pan: data.pan ?? null,
      bankName: data.bankName ?? null,
      accountNumber: data.accountNumber ?? null,
      ifscCode: data.ifscCode ?? null,
    })
    .returning();

  res.status(201).json({
    ...registration,
    createdAt: registration.createdAt.toISOString(),
  });
});

router.get("/registrations/stats", async (_req, res) => {
  const allRegs = await db.select().from(registrationsTable);

  const stats = {
    total: allRegs.length,
    national: allRegs.filter((r) => r.level === "national").length,
    state: allRegs.filter((r) => r.level === "state").length,
    district: allRegs.filter((r) => r.level === "district").length,
    block: allRegs.filter((r) => r.level === "block").length,
    pending: allRegs.filter((r) => r.status === "pending").length,
    approved: allRegs.filter((r) => r.status === "approved").length,
  };

  res.json(stats);
});

router.get("/registrations", async (_req, res) => {
  const registrations = await db
    .select()
    .from(registrationsTable)
    .orderBy(registrationsTable.createdAt);

  res.json(
    registrations.map((r) => ({
      ...r,
      createdAt: r.createdAt.toISOString(),
    }))
  );
});

router.get("/registrations/:id", async (req, res) => {
  const parsed = GetRegistrationParams.safeParse({ id: Number(req.params.id) });
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid ID" });
    return;
  }

  const [registration] = await db
    .select()
    .from(registrationsTable)
    .where(eq(registrationsTable.id, parsed.data.id));

  if (!registration) {
    res.status(404).json({ error: "Registration not found" });
    return;
  }

  res.json({
    ...registration,
    createdAt: registration.createdAt.toISOString(),
  });
});

export default router;
