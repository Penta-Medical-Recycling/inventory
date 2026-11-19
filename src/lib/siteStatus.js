<<<<<<< Updated upstream:src/lib/siteStatus.js
=======
import { listRecords } from "../lib/airtable.js";
import { json } from "../lib/responses.js";

>>>>>>> Stashed changes:backend/src/routes/siteStatus.js
const VALID_STATUSES = new Set(["Online", "Offline"]);

const functionName = (record) =>
  String(record?.fields?.Function ?? record?.fields?.Funciton ?? "").trim();

const findRecord = (records, id, functionPattern) =>
  records.find((record) => String(record?.fields?.ID ?? "") === id) ||
  records.find((record) => functionPattern.test(functionName(record)));

const normalizeRecord = (record, role) => {
  if (!record) throw new Error(`Site-Status is missing the ${role} record`);

  const status = String(record.fields?.Status ?? "").trim();
  if (!VALID_STATUSES.has(status)) {
    throw new Error(`Site-Status ${role} record has an invalid Status`);
  }

  return {
    status,
    message:
      typeof record.fields?.Message === "string" ? record.fields.Message : "",
  };
};

<<<<<<< Updated upstream:src/lib/siteStatus.js
export function parseSiteStatusRecords(records) {
=======
const findRecord = (records, id) =>
  records.find((record) => String(record?.fields?.ID ?? "") === id);

function parseSiteStatusRecords(records) {
>>>>>>> Stashed changes:backend/src/routes/siteStatus.js
  if (!Array.isArray(records)) {
    throw new Error("Site-Status response did not contain a records array");
  }

  return {
    announcement: normalizeRecord(findRecord(records, "1"), "announcement"),
    platform: normalizeRecord(findRecord(records, "2"), "platform"),
  };
<<<<<<< Updated upstream:src/lib/siteStatus.js
}
=======
}

export async function handleSiteStatus(request, env) {
  const records = await listRecords(env, "Site-Status");
  const status = parseSiteStatusRecords(records);

  return json(status, { cache: "public, max-age=10" });
}
>>>>>>> Stashed changes:backend/src/routes/siteStatus.js
