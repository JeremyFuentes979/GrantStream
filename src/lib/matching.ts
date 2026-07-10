/**
 * Matching engine — compares organization profile against grant metadata
 * to produce a relevance score (0–100).
 */

import type { GrantOpportunity } from "./sources/types";

export interface OrgProfile {
  industry?: string;
  orgSize?: string;
  location?: string;
  fundingPriorities?: string[];
}

export interface MatchedGrant extends GrantOpportunity {
  matchScore: number;
  matchReasons: string[];
}

/**
 * Match an organization's profile against a list of grant opportunities.
 * Returns grants sorted by match score (highest first).
 */
export function matchGrants(profile: OrgProfile, grants: GrantOpportunity[]): MatchedGrant[] {
  const matched: MatchedGrant[] = [];

  for (const grant of grants) {
    const { score, reasons } = calculateScore(profile, grant);
    if (score > 0) {
      matched.push({ ...grant, matchScore: score, matchReasons: reasons });
    }
  }

  return matched.sort((a, b) => b.matchScore - a.matchScore);
}

function calculateScore(profile: OrgProfile, grant: GrantOpportunity): { score: number; reasons: string[] } {
  let score = 20; // Base score for any grant
  const reasons: string[] = ["Grant opportunity exists"];

  // Match by eligible applicants vs org type
  const typeMatch = matchEligibleApplicants(profile.industry, grant.eligibleApplicants);
  if (typeMatch) {
    score += 25;
    reasons.push(`Eligible applicant type matches your organization (${typeMatch})`);
  }

  // Match by location/geographic restriction
  if (grant.location && profile.location) {
    const locMatch = matchLocation(profile.location, grant.location);
    if (locMatch) {
      score += 15;
      reasons.push(`Geographic eligibility matches your location`);
    }
  } else if (!grant.location) {
    // No geographic restriction — open to all
    score += 10;
    reasons.push("Open to all geographic areas");
  }

  // Match by award range vs org size
  if (profile.orgSize && grant.awardAmountMax) {
    const sizeMatch = matchAwardRange(profile.orgSize, grant.awardAmountMax);
    if (sizeMatch) {
      score += 15;
      reasons.push(`Award range ($${grant.awardAmountMax?.toLocaleString()}) aligns with your organization size`);
    }
  }

  // Match by funding priorities / categories
  if (profile.fundingPriorities && profile.fundingPriorities.length > 0 && grant.categories.length > 0) {
    for (const priority of profile.fundingPriorities) {
      for (const category of grant.categories) {
        if (keywordMatch(priority, category)) {
          score += 15;
          reasons.push(`Matches your funding priority: "${priority}"`);
          break;
        }
      }
    }
  }

  // Partial title/description keyword matching
  if (profile.fundingPriorities && profile.fundingPriorities.length > 0) {
    const desc = (grant.title + " " + grant.description).toLowerCase();
    let keywordHits = 0;
    for (const priority of profile.fundingPriorities) {
      const words = priority.toLowerCase().split(/\s+/);
      for (const word of words) {
        if (word.length > 2 && desc.includes(word)) {
          keywordHits++;
          break;
        }
      }
    }
    if (keywordHits > 0) {
      score += Math.min(keywordHits * 5, 15);
      reasons.push(`Keywords from your priorities found in grant description`);
    }
  }

  // Boost for non-expired deadlines
  if (grant.deadline) {
    const deadline = new Date(grant.deadline);
    const now = new Date();
    if (deadline > now) {
      const daysUntilDeadline = Math.ceil((deadline.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
      if (daysUntilDeadline > 0 && daysUntilDeadline <= 30) {
        score += 10;
        reasons.push(`Deadline approaching (${daysUntilDeadline} days)`);
      } else if (daysUntilDeadline > 30) {
        score += 5;
        reasons.push(`Sufficient time to apply (${daysUntilDeadline} days)`);
      }
    }
  }

  return { score: Math.min(score, 100), reasons };
}

function matchEligibleApplicants(industry: string | undefined, eligible: string[]): string | null {
  if (!industry || eligible.length === 0) return null;

  const industryLower = industry.toLowerCase();

  for (const e of eligible) {
    const eLower = e.toLowerCase();
    if (
      (industryLower.includes("education") && (eLower.includes("education") || eLower.includes("school"))) ||
      (industryLower.includes("government") && (eLower.includes("government") || eLower.includes("city") || eLower.includes("county") || eLower.includes("state"))) ||
      (industryLower.includes("nonprofit") && (eLower.includes("nonprofit") || eLower.includes("501") || eLower.includes("non-profit"))) ||
      (industryLower.includes("public") && (eLower.includes("public") || eLower.includes("government"))) ||
      (eLower.includes("all") || eLower.includes("any"))
    ) {
      return e;
    }
  }

  return null;
}

function matchLocation(orgLocation: string, grantLocation: string): boolean {
  const orgLower = orgLocation.toLowerCase();
  const grantLower = grantLocation.toLowerCase();

  // Exact state match
  if (grantLower.includes(orgLower)) return true;

  // National/state-level match
  if (grantLower.includes("nation") || grantLower.includes("all states")) return true;

  return false;
}

function matchAwardRange(orgSize: string, awardMax: number): boolean {
  const size = orgSize.toLowerCase();
  if (size.includes("small") || size.includes("1-") || size.includes("under")) {
    return awardMax <= 250_000;
  }
  if (size.includes("medium") || size.includes("10-") || size.includes("20-") || size.includes("50-")) {
    return awardMax >= 50_000 && awardMax <= 1_000_000;
  }
  if (size.includes("large") || size.includes("100+") || size.includes("200+")) {
    return awardMax >= 100_000;
  }
  return true;
}

function keywordMatch(a: string, b: string): boolean {
  const aWords = a.toLowerCase().split(/\s+/);
  const bLower = b.toLowerCase();
  return aWords.some((word) => word.length > 2 && bLower.includes(word));
}