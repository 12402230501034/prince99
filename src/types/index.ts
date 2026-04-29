/**
 * @fileoverview Core domain model contracts for the CivicEdge platform.
 */

export interface VoterProfile {
  uid: string;
  email: string | null;
  displayName?: string;
  isFirstTimeVoter: boolean;
  eligibilityResult?: EligibilityResponse | null;
  createdAt?: string;
}

export interface EligibilityResponse {
  isEligible: boolean;
  statusReason: string;
  recommendedActions: string[];
}

export interface JourneyStep {
  id: string;
  order: number;
  title: string;
  description: string;
  icon: string;
  ctaLabel?: string;
  ctaUrl?: string;
}

export interface FAQItem {
  id?: string;
  question: string;
  answer: string;
  category: string;
  tags?: string[];
}

export interface ChatMessage {
  id?: string;
  role: 'user' | 'model';
  content: string;
  timestamp: Date | string;
}
