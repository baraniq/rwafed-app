#!/usr/bin/env node
// scripts/deploy-update.mjs
// Builds, zips dist/, uploads to GitHub Releases, updates Firebase
// Usage: node scripts/deploy-update.mjs [version] [message]
// Example: node scripts/deploy-update.mjs 1.3.0 "إصلاح التقويم"

import { execSync } from "child_process";
import { readFileSync, writeFileSync, readdirSync, statSync } from "fs";
import { join, basename } from "path";
import { createWriteStream } from "fs";
import https from "https";
import http from "http";

const REPO = "baraniq/rwafed-app";
const TOKEN = process.env.GITHUB_TOKEN || "";
const FIREBASE_DB = "https://nsem-320eb-default-rtdb.asia-southeast1.firebasedatabase.app";
const FIREBASE_TOKEN = process.env.FIREBASE_TOKEN || "";

const version = process.argv[2] || "1.0.0";
const message = process.argv[3] || "تحديث جديد";

console.log(`\n🚀 Deploying live update v${version}`);
console.log(`   Message: ${message}\n`);

// Step 1: Build
console.log("📦 Building...");
execSync("npm run build", { stdio: "inherit" });

// Step 2: Zip dist/
console.log("🗜️  Zipping dist/...");
const zipPath = join(process.cwd(), `dist-v${version}.zip`);
if (process.platform === "win32") {
  execSync(`powershell -Command "Compress-Archive -Path 'dist\\*' -DestinationPath '${zipPath}' -Force"`, { stdio: "inherit" });
} else {
  execSync(`cd dist && zip -r ../dist.zip .`, { stdio: "inherit" });
}

// Step 3: Upload to GitHub Releases
console.log("📤 Uploading to GitHub Releases...");

async function apiRequest(method, urlPath, body, contentType = "application/json") {
  return new Promise((resolve, reject) => {
    const url = new URL(`https://api.github.com${urlPath}`);
    const options = {
      hostname: url.hostname,
      path: url.pathname + url.search,
      method,
      headers: {
        Authorization: `token ${TOKEN}`,
        Accept: "application/vnd.github+json",
        "User-Agent": "rwafed-deploy",
        ...(body && contentType !== "application/octet-stream" ? { "Content-Type": contentType } : {}),
        ...(body && contentType === "application/octet-stream" ? { "Content-Type": contentType } : {}),
      },
    };
    const req = https.request(options, (res) => {
      let data = "";
      res.on("data", (chunk) => (data += chunk));
      res.on("end", () => {
        try { resolve(JSON.parse(data)); }
        catch { resolve(data); }
      });
    });
    req.on("error", reject);
    if (body) req.write(typeof body === "string" ? body : body);
    req.end();
  });
}

async function uploadFile(filePath, uploadUrl) {
  return new Promise((resolve, reject) => {
    const fileData = readFileSync(filePath);
    const url = new URL(uploadUrl);
    const options = {
      hostname: url.hostname,
      path: url.pathname + url.search,
      method: "POST",
      headers: {
        Authorization: `token ${TOKEN}`,
        "Content-Type": "application/vnd.android.package-archive",
        "Content-Length": fileData.length,
        Accept: "application/vnd.github+json",
        "User-Agent": "rwafed-deploy",
      },
    };
    const req = https.request(options, (res) => {
      let data = "";
      res.on("data", (chunk) => (data += chunk));
      res.on("end", () => {
        try { resolve(JSON.parse(data)); }
        catch { resolve(data); }
      });
    });
    req.on("error", reject);
    req.write(fileData);
    req.end();
  });
}

// Delete existing release if present
try {
  const releases = await apiRequest("GET", `/repos/${REPO}/releases`);
  if (Array.isArray(releases)) {
    const existing = releases.find((r) => r.tag_name === `live-v${version}`);
    if (existing) {
      console.log("   Deleting existing release...");
      await apiRequest("DELETE", `/repos/${REPO}/releases/${existing.id}`);
    }
  }
} catch { /* ignore */ }

// Create release
const release = await apiRequest("POST", `/repos/${REPO}/releases`, JSON.stringify({
  tag_name: `live-v${version}`,
  name: `Live Update v${version}`,
  body: message,
  make_latest: "false",
}));
console.log(`   Release created: ${release.tag_name}`);

// Upload zip
const fileData = readFileSync(zipPath);
const uploadResult = await uploadFile(zipPath, release.upload_url.replace(/\{.*\}/, `?name=dist-v${version}.zip`));
const bundleUrl = uploadResult.browser_download_url;
console.log(`   Bundle URL: ${bundleUrl}`);

// Step 4: Update Firebase
console.log("🔥 Updating Firebase...");
const updateData = {
  version,
  message,
  bundleUrl,
  timestamp: Date.now(),
};

// Write temp JSON for Firebase REST API
const tempFile = join(process.cwd(), ".tmp-firebase.json");
writeFileSync(tempFile, JSON.stringify(updateData));

try {
  execSync(`curl -s -X PUT "${FIREBASE_DB}/liveUpdate/latest.json" -d @${tempFile}`, { stdio: "inherit" });
  console.log("   Firebase updated!");
} catch {
  console.log("   ⚠️  Firebase update via curl failed. Manual update needed.");
  console.log(`   Set: liveUpdate/latest = ${JSON.stringify(updateData)}`);
}

// Cleanup
try { require("fs").unlinkSync(zipPath); } catch { /* ignore */ }
try { require("fs").unlinkSync(tempFile); } catch { /* ignore */ }

console.log(`\n✅ Live update v${version} deployed!`);
console.log(`   Bundle: ${bundleUrl}`);
console.log(`   Firebase path: liveUpdate/latest`);
console.log(`\n📱 To test: reinstall APK, then this update will be applied on next launch.\n`);
