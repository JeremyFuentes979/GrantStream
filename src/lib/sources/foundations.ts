/**
 * Private foundation grant data sources.
 * Major foundations that fund public service entities.
 *
 * Uses RSS feeds and web scraping since few foundations offer public APIs.
 */

import type { DataSource, GrantOpportunity } from "./types";

const USER_AGENT = "GrantStream/1.0 (grant-discovery-engine; +https://grantstream.dev)";

interface FoundationConfig {
  id: string;
  name: string;
  /** RSS feed URL (preferred) or search URL */
  feedUrl: string;
  /** Foundation type for categorization */
  type: string;
}

const FOUNDATIONS: FoundationConfig[] = [
  {
    id: "ford-foundation",
    name: "Ford Foundation",
    feedUrl: "https://www.fordfoundation.org/work/our-grants/rss",
    type: "Private Foundation",
  },
  {
    id: "gates-foundation",
    name: "Bill & Melinda Gates Foundation",
    feedUrl: "https://www.gatesfoundation.org/about/committed-grants/rss",
    type: "Private Foundation",
  },
  {
    id: "walton-foundation",
    name: "Walton Family Foundation",
    feedUrl: "https://www.waltonfamilyfoundation.org/grants/rss",
    type: "Private Foundation",
  },
  {
    id: "knight-foundation",
    name: "Knight Foundation",
    feedUrl: "https://knightfoundation.org/grants/rss",
    type: "Private Foundation",
  },
  {
    id: "bloomberg-philanthropies",
    name: "Bloomberg Philanthropies",
    feedUrl: "https://www.bloomberg.org/rss",
    type: "Private Foundation",
  },
];

/**
 * Parse an RSS/XML feed into grant opportunities.
 */
function parseRssFeed(xml: string, config: FoundationConfig): GrantOpportunity[] {
  const results: GrantOpportunity[] = [];

  try {
    // Simple RSS item extraction using regex (no XML parser dependency)
    const itemRegex = /<item>([\s\S]*?)<\/item>/gi;
    let match: RegExpExecArray | null;

    while ((match = itemRegex.exec(xml)) !== null) {
      const item = match[1];

      const title = extractTag(item, "title");
      const description = extractTag(item, "description") || extractTag(item, "content:encoded") || "";
      const link = extractTag(item, "link");
      const pubDate = extractTag(item, "pubDate");
      const category = extractTag(item, "category");

      if (!title) continue;

      const cleanDesc = description
        .replace(/<[^>]*>/g, "") // strip HTML
        .replace(/&[a-z]+;/g, " ") // strip entities
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 1000);

      results.push({
        externalId: `${config.id}-${title.slice(0, 40).replace(/\s+/g, "-").replace(/[^a-zA-Z0-9-]/g, "")}`,
        title: title.replace(/<[^>]*>/g, "").trim(),
        description: cleanDesc,
        agency: config.name,
        deadline: pubDate ? new Date(pubDate).toISOString() : null,
        awardAmountMin: null,
        awardAmountMax: null,
        eligibleApplicants: ["Nonprofit", "Public Entity"],
        categories: category ? [category.trim(), config.type] : [config.type],
        cfdaNumbers: [],
        location: null,
        url: link || config.feedUrl,
        source: config.id,
      });
    }
  } catch (e) {
    console.error(`[${config.id}] RSS parse error:`, e);
  }

  return results;
}

function extractTag(xml: string, tag: string): string {
  const regex = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i");
  const match = regex.exec(xml);
  return match ? match[1].trim() : "";
}

/**
 * Create a foundation data source from a config.
 */
function createFoundationSource(config: FoundationConfig): DataSource {
  return {
    id: config.id,
    name: config.name,
    rateLimitMs: 5_000,

    async fetch(_since: string | null, signal?: AbortSignal): Promise<GrantOpportunity[]> {
      try {
        const response = await fetch(config.feedUrl, {
          headers: {
            "User-Agent": USER_AGENT,
            Accept: "application/rss+xml, application/xml, text/xml",
          },
          signal,
        });

        if (!response.ok) {
          console.error(`[${config.id}] HTTP ${response.status}`);
          return [];
        }

        const xml = await response.text();
        return parseRssFeed(xml, config);
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") throw error;
        console.error(`[${config.id}] Fetch error:`, error);
      }

      return [];
    },
  };
}

export const foundationSources = FOUNDATIONS.map(createFoundationSource);