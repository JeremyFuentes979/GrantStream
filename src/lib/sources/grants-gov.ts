/**
 * Grants.gov API data source.
 * Uses the public Grants API v2 to search for active grant opportunities.
 *
 * API docs: https://www.grants.gov/grantsws/rest/
 * We use the "search" endpoint with filters for active opportunities.
 */

import type { DataSource, GrantOpportunity } from "./types";

const BASE_URL = "https://www.grants.gov/grantsws/rest";
const USER_AGENT = "GrantStream/1.0 (grant-discovery-engine; +https://grantstream.dev)";

interface GrantsGovSearchResult {
  oppNumber: string;
  oppTitle: string;
  agency: string;
  agencyCode: string;
  closeDate: string | null;
  awardCeiling: string | null;
  awardFloor: string | null;
  cfdaList: { cfdaNumber: string }[] | null;
  description: string;
  eligibleApplicants: { applicantName: string }[] | null;
  category: string;
  url: string;
}

export const grantsGovSource: DataSource = {
  id: "grants-gov",
  name: "Grants.gov",
  rateLimitMs: 2_000, // 2 seconds between requests — be respectful

  async fetch(_since: string | null, signal?: AbortSignal): Promise<GrantOpportunity[]> {
    const results: GrantOpportunity[] = [];

    try {
      // Use the SynopsisData search endpoint (returns active opportunities)
      const url = `${BASE_URL}/opportunities/search/execute`;

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "User-Agent": USER_AGENT,
          Accept: "application/json",
        },
        body: JSON.stringify({
          startRecordNum: 0,
          sortBy: "openDate",
          sortOrder: "desc",
          rows: 200,
        }),
        signal,
      });

      if (!response.ok) {
        console.error(`[grants-gov] API returned ${response.status}`);
        return results;
      }

      const data = (await response.json()) as {
        success?: boolean;
        opportunities?: GrantsGovSearchResult[];
      };

      if (!data?.opportunities) {
        console.error("[grants-gov] No opportunities in response");
        return results;
      }

      for (const opp of data.opportunities) {
        const deadline = opp.closeDate ? new Date(opp.closeDate).toISOString() : null;
        const awardMax = opp.awardCeiling ? parseFloat(opp.awardCeiling) : null;
        const awardMin = opp.awardFloor ? parseFloat(opp.awardFloor) : null;

        const eligibleApplicants = opp.eligibleApplicants
          ? opp.eligibleApplicants.map((e) => e.applicantName)
          : [];

        const cfdaNumbers = opp.cfdaList ? opp.cfdaList.map((c) => c.cfdaNumber) : [];

        results.push({
          externalId: opp.oppNumber,
          title: opp.oppTitle || "Untitled",
          description: opp.description || "",
          agency: opp.agency || "",
          deadline,
          awardAmountMin: awardMin,
          awardAmountMax: awardMax,
          eligibleApplicants,
          categories: opp.category ? [opp.category] : [],
          cfdaNumbers,
          location: null, // Grants.gov doesn't always provide geographic restriction in search
          url: opp.url || `https://www.grants.gov/view-opportunity.html?oppId=${opp.oppNumber}`,
          source: "grants-gov",
        });
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        throw error;
      }
      console.error("[grants-gov] Fetch error:", error);
    }

    return results;
  },
};