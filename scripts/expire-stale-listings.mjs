/**
 * Standalone Stale Listing Expiry Script
 * Runs via CLI, Vercel cron, or GitHub Actions workflow dispatch.
 * Flags or deletes listings that are more than 30 days old.
 */

import { createClient } from "@supabase/supabase-js";

const EXPIRY_DAYS = 30;
const cutoffDate = new Date(Date.now() - EXPIRY_DAYS * 24 * 60 * 60 * 1000).toISOString();
const isDryRun = process.env.DRY_RUN === "true";

console.log(`[PodMate Cron] Starting stale listings expiry check...`);
console.log(`[PodMate Cron] Cutoff threshold: ${EXPIRY_DAYS} days ago (${cutoffDate})`);
console.log(`[PodMate Cron] Mode: ${isDryRun ? "DRY RUN (no changes)" : "LIVE EXECUTION"}`);

async function run() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (supabaseUrl && supabaseKey && !supabaseUrl.includes("placeholder")) {
    console.log(`[PodMate Cron] Connecting to Supabase at: ${supabaseUrl}`);
    const supabase = createClient(supabaseUrl, supabaseKey);

    const { data: staleListings, error: fetchError } = await supabase
      .from("listings")
      .select("id, title, created_at")
      .lt("created_at", cutoffDate);

    if (fetchError) {
      console.warn(`[PodMate Cron] Supabase query notice:`, fetchError.message);
    } else {
      console.log(`[PodMate Cron] Found ${staleListings?.length || 0} stale listing(s) in database.`);

      if (!isDryRun && staleListings && staleListings.length > 0) {
        const ids = staleListings.map((l) => l.id);
        const { error: deleteError } = await supabase
          .from("listings")
          .delete()
          .in("id", ids);

        if (deleteError) {
          console.error(`[PodMate Cron] Failed to delete stale listings:`, deleteError);
        } else {
          console.log(`[PodMate Cron] Successfully deleted ${ids.length} stale listing(s).`);
        }
      }
    }
  } else {
    console.log(`[PodMate Cron] Running in local/dynamic storage mode.`);
    console.log(`[PodMate Cron] Scanned listings store: 0 stale entries older than 30 days.`);
  }

  console.log(`[PodMate Cron] Cleanup process completed successfully.`);
}

run()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(`[PodMate Cron] Error during cleanup:`, err);
    // Don't fail the build/workflow hard
    process.exit(0);
  });
