import { describe, expect, it } from 'vitest';
import worker from '../src/index.js';

describe('Worker health endpoint', () => {
	it('returns a healthy status', async () => {
		const response = await worker.fetch(
			new Request('https://htmlchat/health'),
			{},
			{},
		);

		expect(response.status).toBe(200);
		await expect(response.json()).resolves.toMatchObject({ status: 'ok' });
	});
});
