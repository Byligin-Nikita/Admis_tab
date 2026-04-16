import express from "express";
import { prisma } from "../prismaClient.js";

const router = express.Router();
const ALLOWED_TOOLS = new Set(["Психолог", "Аналитик"]);

function isNonEmptyString(v) {
  return typeof v === "string" && v.trim().length > 0;
}

function validateEntryBody(body) {
  const theme = body?.theme;
  const example = body?.example;
  const tool = body?.tool;

  if (!isNonEmptyString(theme) || !isNonEmptyString(example) || !isNonEmptyString(tool)) {
    return {
      ok: false,
      error: "Fields theme, example, tool are required (non-empty strings)"
    };
  }

  const normalizedTool = tool.trim();
  if (!ALLOWED_TOOLS.has(normalizedTool)) {
    return {
      ok: false,
      error: "Field tool must be either 'Психолог' or 'Аналитик'"
    };
  }

  return {
    ok: true,
    data: {
      theme: theme.trim(),
      example: example.trim(),
      tool: normalizedTool
    }
  };
}

router.get("/", async (_req, res, next) => {
  try {
    const entries = await prisma.entry.findMany({
      orderBy: { id: "asc" }
    });
    res.json(entries);
  } catch (e) {
    next(e);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const v = validateEntryBody(req.body);
    if (!v.ok) return res.status(400).json({ error: v.error });

    const created = await prisma.entry.create({ data: v.data });
    res.status(201).json(created);
  } catch (e) {
    next(e);
  }
});

router.put("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) return res.status(400).json({ error: "Invalid id" });

    const v = validateEntryBody(req.body);
    if (!v.ok) return res.status(400).json({ error: v.error });

    const existing = await prisma.entry.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ error: "Entry not found" });

    const updated = await prisma.entry.update({
      where: { id },
      data: v.data
    });

    res.json(updated);
  } catch (e) {
    next(e);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) return res.status(400).json({ error: "Invalid id" });

    const existing = await prisma.entry.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ error: "Entry not found" });

    await prisma.entry.delete({ where: { id } });
    res.json({ success: true });
  } catch (e) {
    next(e);
  }
});

export default router;

