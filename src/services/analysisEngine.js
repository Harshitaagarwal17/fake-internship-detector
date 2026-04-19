/**
 * InternShield — Client-side Scam Analysis Engine
 * Performs heuristic analysis on internship offer text
 */

const PRESSURE_WORDS = [
  'urgent', 'immediately', 'act now', 'limited spots', 'last chance',
  'hurry', 'deadline today', 'expiring', 'don\'t miss', 'once in a lifetime',
  'selected candidates only', 'exclusive offer', 'respond within 24 hours',
  'confirm your slot', 'seats filling fast'
];

const SCAM_PHRASES = [
  'registration fee', 'processing fee', 'security deposit', 'pay to apply',
  'bank details', 'account number', 'wire transfer', 'western union',
  'money order', 'gift card', 'cryptocurrency payment', 'upfront payment',
  'training fee', 'no interview required', 'guaranteed placement',
  'work from home guaranteed', 'earn \\$\\d+ per', 'no experience needed',
  'congratulations you have been selected', 'you have been shortlisted'
];

const FREE_EMAIL_PROVIDERS = [
  'gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'aol.com',
  'mail.com', 'protonmail.com', 'yandex.com', 'zoho.com', 'icloud.com',
  'gmx.com', 'live.com', 'rediffmail.com'
];

const SUSPICIOUS_TLDS = [
  '.xyz', '.top', '.club', '.online', '.site', '.fun',
  '.icu', '.buzz', '.monster', '.click', '.link', '.space'
];

function analyzeTextPatterns(text) {
  const lower = text.toLowerCase();
  const findings = [];
  let score = 0;

  // Check pressure words
  const pressureFound = PRESSURE_WORDS.filter(w => lower.includes(w));
  if (pressureFound.length >= 3) {
    score += 25;
    findings.push(`High-pressure language: "${pressureFound.slice(0, 3).join('", "')}"`);
  } else if (pressureFound.length >= 1) {
    score += 10;
    findings.push(`Pressure language detected: "${pressureFound[0]}"`);
  }

  // Check scam phrases
  const scamFound = SCAM_PHRASES.filter(p => {
    const regex = new RegExp(p, 'i');
    return regex.test(lower);
  });
  if (scamFound.length >= 2) {
    score += 35;
    findings.push(`Multiple scam indicators: mentions of fees, payments, or guaranteed outcomes`);
  } else if (scamFound.length >= 1) {
    score += 20;
    findings.push(`Suspicious phrase detected: "${scamFound[0]}"`);
  }

  // Check vagueness
  const hasRoleTitle = /\b(intern|developer|analyst|engineer|designer|manager|assistant|coordinator)\b/i.test(text);
  const hasCompanyDetail = text.length > 200;
  if (!hasRoleTitle) {
    score += 10;
    findings.push('No specific role title mentioned');
  }
  if (!hasCompanyDetail && text.length < 100) {
    score += 8;
    findings.push('Very short description — lack of detail is suspicious');
  }

  // Check for salary promises
  if (/\$\d{4,}|\₹\s?\d{4,}|salary.*guarantee|stipend.*\d{5,}/i.test(text)) {
    score += 12;
    findings.push('Unrealistic salary/stipend promises');
  }

  const status = score >= 25 ? 'danger' : score >= 10 ? 'warn' : 'safe';
  return {
    name: 'AI Text Analysis',
    status,
    score: Math.min(score, 40),
    detail: findings.length > 0 ? findings.join('. ') : 'Professional language, clear role description',
  };
}

function analyzeEmailDomain(email) {
  if (!email || !email.includes('@')) {
    return { name: 'Email Domain', status: 'warn', score: 10, detail: 'No email provided for verification' };
  }

  const domain = email.split('@')[1].toLowerCase();
  let score = 0;
  const findings = [];

  // Free provider check
  if (FREE_EMAIL_PROVIDERS.includes(domain)) {
    score += 20;
    findings.push(`Free email provider (${domain}) used for corporate communication`);
  }

  // Suspicious TLD
  const hasSuspiciousTLD = SUSPICIOUS_TLDS.some(tld => domain.endsWith(tld));
  if (hasSuspiciousTLD) {
    score += 20;
    findings.push(`Suspicious top-level domain detected`);
  }

  // Random-looking domain
  if (/\d{3,}/.test(domain) || domain.length > 25) {
    score += 10;
    findings.push('Domain appears auto-generated or suspicious');
  }

  // Hyphen-heavy domains
  if ((domain.match(/-/g) || []).length >= 3) {
    score += 10;
    findings.push('Domain contains excessive hyphens');
  }

  const status = score >= 20 ? 'danger' : score >= 10 ? 'warn' : 'safe';
  return {
    name: 'Email Domain',
    status,
    score: Math.min(score, 30),
    detail: findings.length > 0 ? findings.join('. ') : `Corporate domain (${domain}) appears legitimate`,
  };
}

function analyzeCompany(companyName) {
  if (!companyName || companyName.trim().length < 2) {
    return { name: 'Company Existence', status: 'warn', score: 15, detail: 'No company name provided for verification' };
  }

  // Heuristic checks (in production, this would call APIs)
  const lower = companyName.toLowerCase();
  const findings = [];
  let score = 0;

  // Very generic names
  const genericTerms = ['global', 'international', 'solutions', 'technologies', 'services', 'enterprises'];
  const genericCount = genericTerms.filter(t => lower.includes(t)).length;
  if (genericCount >= 2) {
    score += 10;
    findings.push('Company name uses multiple generic corporate terms');
  }

  // Very short or very long names
  if (companyName.trim().length <= 3) {
    score += 5;
    findings.push('Unusually short company name');
  }

  if (companyName.trim().length > 50) {
    score += 5;
    findings.push('Unusually long company name');
  }

  // Simulated external check result
  if (score < 10) {
    findings.push('Company name appears plausible — verify on LinkedIn and official registries');
  }

  const status = score >= 15 ? 'danger' : score >= 5 ? 'warn' : 'safe';
  return {
    name: 'Company Existence',
    status,
    score: Math.min(score, 20),
    detail: findings.join('. '),
  };
}

function analyzeGrammar(text) {
  let score = 0;
  const findings = [];

  // Check for ALL CAPS abuse
  const words = text.split(/\s+/);
  const capsWords = words.filter(w => w.length > 3 && w === w.toUpperCase());
  if (capsWords.length > 5) {
    score += 8;
    findings.push('Excessive use of ALL CAPS');
  }

  // Excessive exclamation marks
  if ((text.match(/!/g) || []).length > 5) {
    score += 5;
    findings.push('Excessive exclamation marks');
  }

  // Very poor formatting
  if ((text.match(/\n\n\n/g) || []).length > 3) {
    score += 3;
    findings.push('Poor text formatting');
  }

  const status = score >= 8 ? 'warn' : 'safe';
  return {
    name: 'Grammar & Tone',
    status,
    score: Math.min(score, 15),
    detail: findings.length > 0 ? findings.join('. ') : 'Professional tone detected',
  };
}

function analyzeContactInfo(text) {
  const findings = [];
  let score = 0;

  const hasPhone = /(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/.test(text);
  const hasEmail = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(text);
  const hasAddress = /\d+\s+[\w\s]+(?:street|st|avenue|ave|road|rd|boulevard|blvd|drive|dr|lane|ln)/i.test(text);

  if (!hasPhone && !hasEmail) {
    score += 10;
    findings.push('No contact information found in the offer');
  }

  if (hasPhone) {
    findings.push('Phone number format detected');
  }
  if (hasAddress) {
    findings.push('Physical address mentioned');
  }

  const status = score >= 10 ? 'danger' : score >= 5 ? 'warn' : 'safe';
  return {
    name: 'Contact Info',
    status,
    score: Math.min(score, 15),
    detail: findings.length > 0 ? findings.join('. ') : 'Valid contact information present',
  };
}

function analyzeJobPortal(text, companyName) {
  // Simulated — in production would call job portal APIs
  const findings = [];
  let score = 5; // Default mild uncertainty

  findings.push('Automated portal verification not available — manual check recommended');

  return {
    name: 'Job Portal Check',
    status: 'warn',
    score: Math.min(score, 10),
    detail: findings.join('. '),
  };
}

/**
 * Main analysis function
 * @param {string} text - The internship offer text
 * @param {string} email - Sender email (optional)
 * @param {string} companyName - Company name (optional)
 * @returns {object} Full analysis result
 */
export function analyzeOffer(text, email = '', companyName = '') {
  const signals = [
    analyzeTextPatterns(text),
    analyzeEmailDomain(email),
    analyzeCompany(companyName),
    analyzeJobPortal(text, companyName),
    analyzeGrammar(text),
    analyzeContactInfo(text),
  ];

  // Weighted score aggregation
  const totalScore = signals.reduce((sum, s) => sum + s.score, 0);
  const normalizedScore = Math.min(Math.round(totalScore * 100 / 130), 100);

  let status, verdict;
  if (normalizedScore >= 61) {
    status = 'scam';
    verdict = `HIGH RISK — Score ${normalizedScore}/100. Multiple scam indicators detected. This offer shows classic signs of a fraudulent internship scheme. Do NOT share personal information or make any payments.`;
  } else if (normalizedScore >= 31) {
    status = 'suspicious';
    verdict = `SUSPICIOUS — Score ${normalizedScore}/100. Some indicators require further verification. Exercise caution and independently verify the company before proceeding.`;
  } else {
    status = 'safe';
    verdict = `LIKELY SAFE — Score ${normalizedScore}/100. This appears to be a legitimate internship offer. Standard verification is still recommended.`;
  }

  const redFlags = signals
    .filter(s => s.status === 'danger')
    .map(s => s.detail);

  const confidence = Math.min(65 + signals.filter(s => s.status !== 'warn').length * 6, 98);

  return {
    score: normalizedScore,
    status,
    verdict,
    signals,
    redFlags,
    confidence,
  };
}

/**
 * Try to extract company name from text
 */
export function extractCompanyName(text) {
  // Simple heuristic: look for patterns like "at [Company]" or "[Company] is hiring"
  const patterns = [
    /(?:at|with|from|by)\s+((?:[A-Z][a-z]+\s?){1,4}(?:Inc|LLC|Ltd|Corp|Pvt|Technologies|Solutions|Labs|Studio|Digital|Media|Consulting)?)/,
    /((?:[A-Z][a-z]+\s?){1,3}(?:Inc|LLC|Ltd|Corp|Pvt|Technologies|Solutions|Labs))\s+(?:is|are|has)/,
    /(?:company|organization|firm):\s*(.+?)(?:\n|$)/i,
  ];

  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match && match[1]) {
      return match[1].trim();
    }
  }
  return '';
}

/**
 * Try to extract email from text
 */
export function extractEmail(text) {
  const match = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  return match ? match[0] : '';
}
