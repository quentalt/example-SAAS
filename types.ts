
import React from 'react';

export enum PricingTier {
  STARTER = 'STARTER',
  PRO = 'PRO',
  ENTERPRISE = 'ENTERPRISE'
}

export interface Feature {
  title: string;
  description: string;
  // Fix: Explicitly import React to resolve the React namespace for ReactNode
  icon: React.ReactNode;
}

export interface Testimonial {
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export interface GenerationResult {
  headline: string;
  subheadline: string;
  cta: string;
}
