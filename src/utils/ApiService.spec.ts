import ApiService from './ApiService';

describe('ApiService', () => {
  const originalFetch = global.fetch;

  afterEach(() => {
    global.fetch = originalFetch;
    jest.restoreAllMocks();
  });

  it('throws Response with 503 status on network failure in getModules', async () => {
    global.fetch = jest
      .fn()
      .mockRejectedValue(new TypeError('Failed to fetch')) as typeof fetch;

    await expect(ApiService.getModules()).rejects.toMatchObject({
      status: 503,
    });
  });

  it('preserves HTTP status error in getLesson', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      status: 404,
    }) as typeof fetch;

    await expect(ApiService.getLesson('mod-1', 'missing')).rejects.toMatchObject({
      status: 404,
    });
  });

  it('URL-encodes module and lesson identifiers in getLesson', async () => {
    const fetchMock = jest.fn().mockResolvedValue({
      ok: true,
      text: async () => '# Lesson',
    });
    global.fetch = fetchMock as typeof fetch;

    const result = await ApiService.getLesson('mod 1', 'lesson/a');
    expect(result).toBe('# Lesson');
    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('/mod%201/lesson%2Fa'),
    );
  });
});
