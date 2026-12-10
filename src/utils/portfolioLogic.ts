import type {
  CompetencyCard,
  CompetencyDomain,
  ExperienceDeliverable,
  ExperienceFilter,
} from '../data/portfolioData';

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormValues, string>>;
}

export function filterCompetencies(
  cards: CompetencyCard[],
  domain: CompetencyDomain
): CompetencyCard[] {
  if (domain === 'all') {
    return cards;
  }
  return cards.filter((card) => card.domain === domain);
}

export function filterExperienceDeliverables(
  deliverables: ExperienceDeliverable[],
  filter: ExperienceFilter
): ExperienceDeliverable[] {
  if (filter === 'all') {
    return deliverables;
  }
  return deliverables.filter((item) => item.domains.includes(filter));
}

export function getVisibleDeliverables(
  deliverables: ExperienceDeliverable[],
  filter: ExperienceFilter,
  expanded: boolean,
  collapsedLimit = 4
): ExperienceDeliverable[] {
  const filtered = filterExperienceDeliverables(deliverables, filter);
  if (expanded) {
    return filtered;
  }
  return filtered.slice(0, collapsedLimit);
}

export function validateContactForm(values: ContactFormValues): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedSubject = values.subject.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedSubject.length < 3) {
    errors.subject = 'Please add a short subject line.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please include a brief message (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoHref(
  recipientEmail: string,
  values: ContactFormValues
): string {
  const subject = values.subject.trim();
  const bodyLines = [
    `Hi Shazid,`,
    '',
    values.message.trim(),
    '',
    '---',
    `From: ${values.name.trim()} (${values.email.trim()})`,
  ];
  const params = new URLSearchParams({
    subject,
    body: bodyLines.join('\n'),
  });
  return `mailto:${recipientEmail}?${params.toString()}`;
}
