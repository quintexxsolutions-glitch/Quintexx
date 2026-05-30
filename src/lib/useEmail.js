/**
 * ─────────────────────────────────────────────────────────────
 *  useEmail — Reusable React Hook for Sending Emails
 * ─────────────────────────────────────────────────────────────
 *  Wraps the /api/send-email endpoint with loading state,
 *  success/error handling, and auto-reset.
 *
 *  Usage in any component:
 *    const { send, loading, success, error } = useEmail();
 *    await send({ type: 'welcome', to: '...', name: '...' });
 * ─────────────────────────────────────────────────────────────
 */

import { useState, useCallback } from 'react';

export function useEmail() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Send an email via the /api/send-email endpoint.
   * @param {Object} payload — Must include `type` plus type-specific fields
   * @returns {Promise<Object>} API response data
   */
  const send = useCallback(async (payload) => {
    setLoading(true);
    setSuccess(false);
    setError(null);

    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to send email');
      }

      setSuccess(true);
      console.log('[useEmail] ✅', data.message);

      // Auto-reset success state after 5 seconds
      setTimeout(() => setSuccess(false), 5000);

      return data;
    } catch (err) {
      setError(err.message);
      console.error('[useEmail] ❌', err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Reset hook state manually.
   */
  const reset = useCallback(() => {
    setLoading(false);
    setSuccess(false);
    setError(null);
  }, []);

  return { send, loading, success, error, reset };
}
