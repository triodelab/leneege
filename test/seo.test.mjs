import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { businessSchema, serializeJsonLd } from "../lib/business-schema.js";

test("clinic structured data identifies both locations without claiming the Limbra clinic as Lene's own", async () => {
  const clinicPage = await readFile(new URL("../app/content/klinikker.html", import.meta.url), "utf8");
  const schema = businessSchema("klinikker");
  const person = schema["@graph"].find((item) => item["@type"] === "Person");
  const locations = schema["@graph"].filter((item) => item["@type"] === "LocalBusiness");
  assert.equal(locations.length, 2);
  const vanloese = locations.find((item) => item.address.addressCountry === "DK");
  const sola = locations.find((item) => item.address.addressCountry === "NO");
  assert.match(clinicPage, /Jernbane Allé 34/);
  assert.match(clinicPage, /Solakrossen 11/);
  assert.equal(vanloese.address.addressLocality, "Vanløse");
  assert.equal(sola.address.addressLocality, "Sola");
  assert.equal(sola.url, "https://limbra.no/klinikker/sola/");
  assert.equal(sola.telephone, undefined);
  assert.deepEqual(person.workLocation.map((item) => item["@id"]), locations.map((item) => item["@id"]));
  assert.equal(businessSchema("")["@graph"].filter((item) => item["@type"] === "LocalBusiness").length, 1);
  assert.equal(businessSchema("ydelser"), null);
});

test("JSON-LD serialization prevents a value from closing the script element", () => {
  const value = { text: "</script><script>alert(1)</script>" };
  const serialized = serializeJsonLd(value);
  assert.equal(serialized.includes("<"), false);
  assert.deepEqual(JSON.parse(serialized), value);
});
