import { describe, expect, it } from 'vitest';
import { isPlaceholderRecipient } from './recipient-policy';

describe('isPlaceholderRecipient', () => {
	it('flags the public demo accounts', () => {
		expect(isPlaceholderRecipient('user@email.com')).toBe(true);
		expect(isPlaceholderRecipient(' Seller@Email.com ')).toBe(true);
		expect(isPlaceholderRecipient('admin@email.com')).toBe(true);
	});

	it('flags any seeded address on the placeholder domain', () => {
		expect(isPlaceholderRecipient('email@email.com')).toBe(true);
	});

	it('flags reserved top-level domains', () => {
		expect(isPlaceholderRecipient('buyer@shop.test')).toBe(true);
		expect(isPlaceholderRecipient('buyer@nowhere.invalid')).toBe(true);
	});

	it('allows real-looking addresses', () => {
		expect(isPlaceholderRecipient('customer@example.com')).toBe(false);
		expect(isPlaceholderRecipient('someone@gmail.com')).toBe(false);
		expect(isPlaceholderRecipient('owner@myemail.com')).toBe(false);
	});
});
