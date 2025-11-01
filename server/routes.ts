import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

let productsCache: any[] | null = null;
let cacheTimestamp: number = 0;
const CACHE_DURATION = 5 * 60 * 1000;

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/products", async (req, res) => {
    try {
      const now = Date.now();
      
      if (productsCache && (now - cacheTimestamp) < CACHE_DURATION) {
        return res.json(productsCache);
      }

      const response = await fetch("https://fakestoreapi.com/products");
      
      if (!response.ok) {
        throw new Error(`FakeStore API error: ${response.statusText}`);
      }

      const products = await response.json();
      productsCache = products;
      cacheTimestamp = now;

      res.json(products);
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({ 
        error: "Failed to fetch products",
        message: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const response = await fetch(`https://fakestoreapi.com/products/${id}`);
      
      if (!response.ok) {
        throw new Error(`FakeStore API error: ${response.statusText}`);
      }

      const product = await response.json();
      res.json(product);
    } catch (error) {
      console.error("Error fetching product:", error);
      res.status(500).json({ 
        error: "Failed to fetch product",
        message: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
