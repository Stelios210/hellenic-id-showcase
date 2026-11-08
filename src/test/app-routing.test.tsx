import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { documents, getDocument } from "@/lib/documents";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
function makeRouter() {
  return createRouter({ routeTree, context: { queryClient: new QueryClient() } });
}

describe("App routing", () => {
  it.each(["/", "/promo", "/eggrafo/tautotita", "/qr/tautotita"])("matches a page for %s", (path) => {
    const matches = makeRouter().matchRoutes(path);

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});

describe("Wallet documents", () => {
  it("carries the sample identity card exactly as briefed", () => {
    const id = getDocument("tautotita");

    expect(id?.primaryValue).toBe("ΠΜ 150906");
    expect(id?.secondaryValue).toBe("14/06/2018");
    expect(id?.fields.map((field) => field.value)).toEqual([
      "ΠΑΠΑΔΟΠΟΥΛΟΣ",
      "PAPADOPOULOS",
      "ΠΕΤΡΟΣ",
      "PETROS",
      "ΑΝΤΩΝΙΟΣ",
      "ANTONIOS",
      "ΜΑΡΙΑ",
      "31/05/1976",
      "ΑΘΗΝΑ",
      "Τ.Α. ΔΕΙΓΜΑΤΟΣ",
    ]);
  });

  it("serves only the demo identity card and nothing else", () => {
    expect(documents.map((doc) => doc.id)).toEqual(["tautotita"]);
    expect(getDocument("adeia")).toBeUndefined();
    expect(getDocument("unknown")).toBeUndefined();
    expect(getDocument(undefined)).toBeUndefined();
  });
});
