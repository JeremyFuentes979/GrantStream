/**
 * SAM.gov data source (Contract Opportunities).
 * SAM.gov provides contract and grant-related opportunities.
 *
 * This is a simplified integration using their public API.
 * API docs: https://open.gsa.gov/api/opps-api/
 */

import type { DataSource, GrantOpportunity } from "./types";

const BASE_URL = "https://api.sam.gov/opportunities/v2/search";
const USER_AGENT = "GrantStream/1.0 (grant-discovery-engine; +https://grantstream.dev)";

interface SamGovOpportunity {
  _id: string;
  noticeId: string;
  title: string;
  description: string;
  solicitationNumber?: string;
  postedDate?: string;
  responseDate?: string;
  organizationType?: string;
  naicsCode?: string;
  classificationCode?: string;
  award?: {
    estimatedValue?: number;
  };
  pointOfContact?: {
    email?: string;
  };
  resourceLinks?: string[];
}

interface SamGovResponse {
  totalRecords?: number;
  opportunities?: SamGovOpportunity[];
  errors?: Array<{ message: string }>;
}

export const samGovSource: DataSource = {
  id: "sam-gov",
  name: "SAM.gov",
  rateLimitMs: 3_000,

  async fetch(_since: string | null, signal?: AbortSignal): Promise<GrantOpportunity[]> {
    const results: GrantOpportunity[] = [];

    try {
      // SAM.gov requires an API key for search. We attempt with a public-limited approach:
      // searching for recent opportunities (last 30 days) with postedDate filter.
      const params = new URLSearchParams({
        limit: "100",
        offset: "0",
        // Filter for opportunities posted in the last 90 days
        postedDate: `[${new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]} TO *]`,
        // Filter for "grant" related opportunities
        type: "o", // "o" = opportunity
      });

      const url = `${BASE_URL}?${params}`;
      const response = await fetch(url, {
        headers: {
          "User-Agent": USER_AGENT,
          Accept: "application/json",
        },
        signal,
      });

      if (!response.ok) {
        console.error(`[sam-gov] API returned ${response.status}`);
        return results;
      }

      const data = (await response.json()) as SamGovResponse;

      if (!data?.opportunities) {
        console.error("[sam-gov] No opportunities in response");
        return results;
      }

      for (const opp of data.opportunities) {
        const deadline = opp.responseDate ? new Date(opp.responseDate).toISOString() : null;
        const awardMax = opp.award?.estimatedValue ?? null;

        results.push({
          externalId: opp.noticeId || opp._id,
          title: opp.title || "Untitled",
          description: opp.description || "",
          agency: opp.organizationType || "",
          deadline,
          awardAmountMin: null,
          awardAmountMax: awardMax,
          eligibleApplicants: [],
          categories: opp.naicsCode ? [opp.naicsCode] : [],
          cfdaNumbers: [],
          location: null,
          url: opp.resourceLinks?.[0] || `https://sam.gov/opp/${opp.noticeId || opp._id}`,
          source: "sam-gov",
        });
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        throw error;
      }
      console.error("[sam-gov] Fetch error:", error);
    }

    return results;
  },
};