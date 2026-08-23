import { CapacitorUpdater } from "@capgo/capacitor-updater";
import { ref, get, set as fbSet } from "firebase/database";
import { db } from "./firebase";
import { APP_VERSION } from "./updateChecker";

interface LiveUpdateInfo {
  version: string;
  message: string;
  bundleUrl: string;
}

let downloaded = false;
let pendingVersion = "";

export async function initLiveUpdate() {
  try {
    CapacitorUpdater.notifyAppReady();
  } catch {
    // ignore on web
  }

  try {
    const snap = await get(ref(db, "liveUpdate/latest"));
    if (!snap.exists()) return;
    const data = snap.val() as LiveUpdateInfo;
    if (!data.version || !data.bundleUrl) return;
    if (!isNewer(data.version, APP_VERSION)) return;
    if (data.version === pendingVersion) return;

    pendingVersion = data.version;

    const result = await CapacitorUpdater.download({
      version: data.version,
      url: data.bundleUrl,
    });

    if (result.version) {
      downloaded = true;
      await CapacitorUpdater.set(result);
    }
  } catch (err) {
    console.warn("Live update check failed:", err);
  }
}

export function isUpdateDownloaded() {
  return downloaded;
}

export function getPendingVersion() {
  return pendingVersion;
}

function isNewer(remote: string, local: string): boolean {
  const r = remote.split(".").map(Number);
  const l = local.split(".").map(Number);
  for (let i = 0; i < Math.max(r.length, l.length); i++) {
    const rv = r[i] || 0;
    const lv = l[i] || 0;
    if (rv > lv) return true;
    if (rv < lv) return false;
  }
  return false;
}
