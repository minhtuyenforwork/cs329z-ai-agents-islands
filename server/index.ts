import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { createApp } from './app.js';

const PORT = Number(process.env.PORT ?? 3001);
const { app } = createApp();

const distDir = path.resolve(process.cwd(), 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.use((_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`CS329Z Islands API listening on http://localhost:${PORT}`);
});
