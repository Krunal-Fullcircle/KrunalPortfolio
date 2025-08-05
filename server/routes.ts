import type { Express } from "express";
import { createServer, type Server } from "http";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function registerRoutes(app: Express): Promise<Server> {
  // Resume download endpoint
  app.get("/api/download-resume", (req, res) => {
    const resumePath = path.join(__dirname, "..", "attached_assets", "PabariKrunal_resume_latest_1754400078566.pdf");
    
    res.download(resumePath, "Krunal_Pabari_Resume.pdf", (err) => {
      if (err) {
        console.error("Error downloading resume:", err);
        res.status(404).json({ message: "Resume file not found" });
      }
    });
  });

  const httpServer = createServer(app);
  return httpServer;
}
