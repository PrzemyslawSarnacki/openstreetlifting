import { beforeEach, expect, it, vi } from 'vitest';
import { athletesService, rankingsService } from '#lib/server/api/index.js';
import { load } from './+page.server';

vi.mock('#lib/server/api/index.js', () => ({
  rankingsService: { getGlobalRankings: vi.fn(), getFacets: vi.fn() },
  athletesService: { search: vi.fn() },
}));

beforeEach(() => {
  vi.resetAllMocks();
  vi.mocked(rankingsService.getGlobalRankings).mockResolvedValue({
    data: [],
    pagination: { page: 2, page_size: 50, total_items: 101, total_pages: 3 },
  });
});

function loadAt(search: string) {
  return load({ url: new URL(`http://localhost/${search}`) } as Parameters<typeof load>[0]);
}

it('requests 100 athletes on the main ranking table while retaining filters', async () => {
  const result = await loadAt('?page=2&gender=F&country=FR&series=dcsv-sueddeutsche-meisterschaft');
  expect(rankingsService.getGlobalRankings).toHaveBeenCalledWith(
    expect.objectContaining({
      page: 2,
      page_size: 50,
      gender: 'F',
      country: 'FR',
      series: 'dcsv-sueddeutsche-meisterschaft',
    })
  );
  expect(result).toMatchObject({ pagination: { page_size: 50, total_pages: 3 } });
  expect(rankingsService.getFacets).not.toHaveBeenCalled();
});

<<<<<<< HEAD
function boardTotals(totals: Record<string, number>) {
  vi.mocked(rankingsService.getGlobalRankings).mockImplementation(async (params) => ({
    data: [],
    pagination: {
      page: 1,
      page_size: params.page_size ?? 100,
      total_items: totals[params.movement ?? 'ris'] ?? 0,
      total_pages: 1,
    },
  }));
}

it('counts the athletes a one-event board hides from a name search', async () => {
  boardTotals({ ris: 2, name: 5 });

  const result = await loadAt('?q=michal');

  expect(result).toMatchObject({ otherEventAthletes: 3 });
  expect(rankingsService.getGlobalRankings).toHaveBeenCalledWith(
    expect.objectContaining({ movement: 'name', q: 'michal', page_size: 1 })
  );
});

it('does not look for hidden athletes without a search or on a board that spans events', async () => {
  boardTotals({ ris: 2, name: 5 });

  const unfiltered = await loadAt('');
  const directory = await loadAt('?q=michal&movement=name');

  expect(unfiltered).toMatchObject({ otherEventAthletes: 0 });
  expect(directory).toMatchObject({ otherEventAthletes: 0 });
  expect(rankingsService.getGlobalRankings).toHaveBeenCalledTimes(2);
=======
const hit = (slug: string, rankings: ('total' | 'pullup')[] = []) => ({
  slug,
  first_name: 'A',
  last_name: slug,
  gender: 'M' as const,
  country: 'IT',
  rankings,
  best_entry: null,
});

it('lists matching athletes outside the ranking when searching', async () => {
  vi.mocked(rankingsService.getGlobalRankings).mockResolvedValue({
    data: [{ athlete: { slug: 'jose-rossi' } }],
    pagination: { page: 1, page_size: 100, total_items: 1, total_pages: 1 },
  } as never);
  vi.mocked(athletesService.search).mockResolvedValue({
    data: [hit('jose-rossi', ['total']), hit('marco-rossi', ['pullup']), hit('luca-rossi')],
    total_items: 3,
  });

  const result = (await load({
    url: new URL('http://localhost/?q=rossi'),
  } as Parameters<typeof load>[0])) as { otherAthletes: unknown };

  expect(athletesService.search).toHaveBeenCalledWith('rossi', 20, true);
  expect(result.otherAthletes).toEqual({
    hits: [hit('marco-rossi', ['pullup']), hit('luca-rossi')],
    total: 2,
  });
});

it('skips the athlete search without a query and survives its failure', async () => {
  await load({ url: new URL('http://localhost/') } as Parameters<typeof load>[0]);
  expect(athletesService.search).not.toHaveBeenCalled();

  vi.mocked(athletesService.search).mockRejectedValue(new Error('down'));
  const result = (await load({
    url: new URL('http://localhost/?q=rossi'),
  } as Parameters<typeof load>[0])) as { otherAthletes: unknown; error?: string };
  expect(result.otherAthletes).toBeNull();
  expect(result.error).toBeUndefined();
>>>>>>> 25aa4646818ee2137b5bdddc78b490842494f245
});
