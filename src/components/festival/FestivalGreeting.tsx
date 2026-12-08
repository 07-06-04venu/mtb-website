import { useEffect, useState, Suspense, lazy } from 'react';
import { getActiveFestival } from './festivalService';
import { isFestivalDismissed, markFestivalDismissed, clearFestivalDismissal } from './festivalStorage';
import type { FestivalEvent } from './festivalConfig';

/**
 * Festival greeting system — entry point mounted at the application root.
 *
 * Responsibilities:
 * - Load active festival (async, non-blocking, fail-safe).
 * - Check dismissal state per-festival.
 * - Render the modal when an active festival exists and not dismissed.
 * - Handle dismissal with persistence.
 *
 * The component renders nothing (null) when there is no active festival,
 * so the existing website loads exactly as before with zero overhead.
 */

// Lazy-load the modal so its chunk is only fetched when a festival is active.
const FestivalModal = lazy(() => import('./FestivalModal').then(m => ({ default: m.default })));

// Development test override: ?festivalTest=independence-day
function getDevTestFestival(): FestivalEvent | null {
  if (!import.meta.env.DEV) return null;
  const params = new URLSearchParams(window.location.search);
  const testId = params.get('festivalTest');
  if (!testId) return null;
  // Return a minimal festival event for testing the UI
  if (testId === 'independence-day') {
    return {
      id: 'independence-day-2026',
      name: 'Independence Day',
      title: 'Happy Independence Day',
      startDate: '2026-08-14T00:00:00+05:30',
      endDate: '2026-08-16T23:59:59+05:30',
      enabled: true,
      poster: '/festival/independence-day-2026.svg',
      mobilePoster: '/festival/independence-day-2026.svg',
      greetingTitle: 'Happy Independence Day',
      greetingMessage: 'MTB Lifts Private Limited wishes you and your family a very Happy Independence Day.',
      subtitle: '15 August',
      supportingMessage: 'Celebrating the spirit of freedom, unity and progress.',
      priority: 100,
      theme: { accent: '#f97316', secondary: '#16a34a', decoration: 'chakra' },
      posterAlt: 'MTB Lifts Independence Day greeting — premium glass elevator with subtle tricolor accents and Ashoka Chakra',
      displayOncePerFestival: true,
    };
  }
  return null;
}

export default function FestivalGreeting() {
  const [activeFestival, setActiveFestival] = useState<FestivalEvent | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);

  // Load active festival on mount.
  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        // Development test override
        const devFestival = getDevTestFestival();
        if (devFestival) {
          if (!cancelled) {
            setActiveFestival(devFestival);
            // Dev test bypasses dismissal check entirely
            setShowModal(true);
          }
          if (!cancelled) setLoading(false);
          return;
        }

        const festival = await getActiveFestival();
        
        // Development diagnostics
        if (import.meta.env.DEV) {
          console.info('[MTB Festival]', {
            currentDate: new Date().toISOString(),
            timezone: 'Asia/Kolkata',
            activeFestival: festival?.id ?? null,
            festivalTitle: festival?.title ?? null,
            festivalId: festival?.id ?? null,
            isActive: !!festival,
            artwork: festival?.poster ?? null,
            dismissed: festival ? isFestivalDismissed(festival.id) : null,
          });
        }

        if (!cancelled) {
          setActiveFestival(festival);
          if (festival && !isFestivalDismissed(festival.id)) {
            setShowModal(true);
          }
        }
      } catch (err) {
        // Fail silently — festival is optional.
        if (import.meta.env.DEV) {
          console.error('[MTB Festival] Error loading festival:', err);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) return null;

  // Development: clear dismissal and force show on ?festivalReset=true
  if (import.meta.env.DEV && activeFestival) {
    const params = new URLSearchParams(window.location.search);
    if (params.get('festivalReset') === 'true') {
      clearFestivalDismissal(activeFestival.id);
      if (!showModal) {
        setShowModal(true);
      }
      if (import.meta.env.DEV) {
        console.info('[MTB Festival] Cleared dismissal for:', activeFestival.id, '- forcing showModal=true');
      }
    }
  }

  if (!activeFestival || !showModal) return null;

  function handleClose() {
    const fest = activeFestival!;
    if (fest.displayOncePerFestival !== false) {
      markFestivalDismissed(fest.id);
    }
    setShowModal(false);
  }

  return (
    <Suspense fallback={null}>
      <FestivalModal festival={activeFestival} onClose={handleClose} />
    </Suspense>
  );
}