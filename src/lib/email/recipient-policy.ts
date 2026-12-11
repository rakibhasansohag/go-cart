import { DEMO_ACCOUNTS } from '@/lib/demo-accounts';

/**
 * Domains that never receive GoCart mail. `email.com` is the domain used by the
 * public demo logins and seeded demo users; sending to it only produces bounces
 * that count against the sending account's reputation.
 */
const PLACEHOLDER_DOMAINS = new Set(['email.com']);

/** RFC 2606 / RFC 6761 top-level domains that can never receive mail. */
const RESERVED_TLDS = ['test', 'invalid', 'example', 'localhost'];

const DEMO_EMAILS = new Set(
	DEMO_ACCOUNTS.map((account) => account.email.toLowerCase()),
);

export function isPlaceholderRecipient(email: string) {
	const normalized = email.trim().toLowerCase();
	if (DEMO_EMAILS.has(normalized)) return true;

	const domain = normalized.split('@').pop() ?? '';
	if (PLACEHOLDER_DOMAINS.has(domain)) return true;

	const tld = domain.split('.').pop() ?? '';
	return RESERVED_TLDS.includes(tld);
}
