/**
 * API Configuration
 * Centralized configuration for all API endpoints
 * Uses Vite env if provided, otherwise falls back to the current host.
 */

const defaultHost = `${window.location.protocol}//${window.location.hostname}:3000`;
export const API_BASE_URL = import.meta.env.VITE_API_URL || defaultHost;

const defaultWSHost = `${window.location.protocol === "https:" ? "wss:" : "ws:"}//${window.location.hostname}:3000`;
export const WS_BASE_URL =
  import.meta.env.VITE_WS_URL ||
  (import.meta.env.VITE_API_URL
    ? import.meta.env.VITE_API_URL.replace(/^http/, "ws")
    : defaultWSHost);
