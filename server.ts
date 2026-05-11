import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { google } from "googleapis";
import "dotenv/config";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for Contact Form
  app.post("/api/contact", async (req, res) => {
    const { name, email, subject, message } = req.body;
    
    // Prioridad a la URL del usuario
    const scriptUrl = process.env.GOOGLE_SCRIPT_URL || "https://script.google.com/macros/s/AKfycbxCyGpquKiE49EYg9pWibD4_RaQr8XRVb9xCPnJKvyWrkeLRKWs7YnVONeQZZQQSxNg/exec";

    if (scriptUrl) {
      try {
        console.log("Enviando datos a Google Script...");
        const response = await fetch(scriptUrl, {
          method: "POST",
          body: JSON.stringify({ name, email, subject, message }),
          headers: { "Content-Type": "application/json" },
          redirect: 'follow'
        });
        
        const result = await response.json();
        console.log("Respuesta de Google:", result);
        
        if (response.ok) {
          return res.status(200).json({ success: true });
        } else {
          throw new Error("Google Script devolvió un error");
        }
      } catch (error) {
        console.error("Error enviando a Google Script:", error);
        // Continuamos al fallback si falla por configuración de red
      }
    }

    // Fallback to Service Account logic if configured
    const sheetId = process.env.GOOGLE_SHEET_ID;
    const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
    const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");

    if (!sheetId || !clientEmail || !privateKey) {
      console.warn("Google Sheets credentials not fully configured.");
      // In development or if not configured, we might want to just log it
      // but let's assume it works or fail gracefully
      return res.status(200).json({ 
        success: true, 
        message: "Message received (Simulation: Google Sheets not configured)",
        data: { name, email, subject, message }
      });
    }

    try {
      const auth = new google.auth.JWT(
        clientEmail,
        undefined,
        privateKey,
        ["https://www.googleapis.com/auth/spreadsheets"]
      );

      const sheets = google.sheets({ version: "v4", auth });

      await sheets.spreadsheets.values.append({
        spreadsheetId: sheetId,
        range: "Sheet1!A:E", // Adjust if sheet name is different
        valueInputOption: "RAW",
        requestBody: {
          values: [
            [new Date().toISOString(), name, email, subject, message],
          ],
        },
      });

      res.status(200).json({ success: true });
    } catch (error) {
      console.error("Error saving to Google Sheets:", error);
      res.status(500).json({ 
        success: false, 
        error: "Failed to save message to Google Sheets" 
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
