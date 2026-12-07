export interface InquiryFormInput {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  port: string;
  serviceType: string;
  urgency: 'standard' | 'urgent-24-7';
  vesselName: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof InquiryFormInput, string>>;
}

export function nextCarouselIndex(
  currentIndex: number,
  direction: 'prev' | 'next',
  totalItems: number
): number {
  if (totalItems <= 0) return 0;
  if (direction === 'next') {
    return (currentIndex + 1) % totalItems;
  }
  return (currentIndex - 1 + totalItems) % totalItems;
}

export function getVisibleCarouselWindow<T>(
  items: readonly T[],
  startIndex: number,
  windowSize: number
): T[] {
  if (items.length === 0 || windowSize <= 0) return [];
  const count = Math.min(windowSize, items.length);
  const result: T[] = [];
  for (let i = 0; i < count; i++) {
    result.push(items[(startIndex + i) % items.length]);
  }
  return result;
}

export function toggleAccordionItem(
  currentOpenId: string | null,
  clickedId: string
): string | null {
  return currentOpenId === clickedId ? null : clickedId;
}

export function validateInquiryForm(input: InquiryFormInput): ValidationResult {
  const errors: Partial<Record<keyof InquiryFormInput, string>> = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!input.email.trim() || !emailPattern.test(input.email.trim())) {
    errors.email = 'Please enter a valid corporate email address.';
  }

  const cleanedPhone = input.phone.replace(/[\s\-().+]/g, '');
  if (!cleanedPhone || cleanedPhone.length < 7 || !/^\d+$/.test(cleanedPhone)) {
    errors.phone = 'Please enter a valid phone or 24/7 emergency number.';
  }

  if (!input.port.trim()) {
    errors.port = 'Please select the Tunisian port of call.';
  }

  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message = 'Please describe the vessel situation or support required (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateDispatchReference(
  port: string,
  urgency: 'standard' | 'urgent-24-7',
  timestamp = Date.now()
): string {
  const portCode = port
    .replace(/[^a-zA-Z]/g, '')
    .slice(0, 3)
    .toUpperCase()
    .padEnd(3, 'X');
  const priorityCode = urgency === 'urgent-24-7' ? 'EMRG' : 'STD';
  const suffix = String(timestamp).slice(-5);
  return `TIPIC-${portCode}-${priorityCode}-${suffix}`;
}
