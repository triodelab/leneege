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
  assert.ok(businessSchema("ydelser")["@graph"].some((item) => item["@type"] === "CollectionPage"));
  assert.equal(businessSchema("privatlivspolitik"), null);
});

test("JSON-LD serialization prevents a value from closing the script element", () => {
  const value = { text: "</script><script>alert(1)</script>" };
  const serialized = serializeJsonLd(value);
  assert.equal(serialized.includes("<"), false);
  assert.deepEqual(JSON.parse(serialized), value);
});

test("treatment structured data links each service to its canonical page, provider and booking", async () => {
  const { treatmentSchema } = await import("../lib/business-schema.js");
  const { treatmentPages } = await import("../cms/treatment-pages.js");
  for (const { path, title } of treatmentPages) {
    const [service, breadcrumbs] = treatmentSchema(path, title)["@graph"];
    assert.equal(service.url, `https://leneege.com/${path}/`);
    assert.equal(service.provider.url, "https://leneege.com/om-mig/");
    assert.equal(service.availableChannel.serviceUrl, "https://leneege.com/book/");
    assert.equal(breadcrumbs.itemListElement.at(-1).item, service.url);
  }
});

test("blog navigation uses Danish names and leaves editor content intact", async () => {
  const { prepareBlogMarkup } = await import("../app/blog-markup.js");
  const { htmlToDOM } = await import("html-react-parser");
  const nodes = htmlToDOM('<a href="/uncategorized/stress/" class="post-more">Read more</a><i aria-label="author"></i><div class="the_content_wrapper"><h4>Related posts</h4></div>');
  prepareBlogMarkup(nodes, { "uncategorized/stress": { articleTitle: "Min egen titel" } });
  assert.equal(nodes[0].attribs["aria-label"], "Læs mere – Min egen titel");
  assert.equal(nodes[0].children[0].data, "Læs mere");
  assert.equal(nodes[1].attribs["aria-hidden"], "true");
  assert.equal(nodes[2].children[0].name, "h4");
  assert.equal(nodes[2].children[0].children[0].data, "Related posts");
});
