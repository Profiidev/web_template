import { afterEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/svelte';

const state = vi.hoisted(() => {
  const page: { error: { message: string } | null; status: number } = {
    error: null,
    status: 404
  };
  return { page };
});
vi.mock('$app/state', () => state);

const ErrorPage = (await import('#routes/+error.svelte')).default;

const at = (status: number, message?: string) => {
  state.page.status = status;
  state.page.error = message === undefined ? null : { message };
  render(ErrorPage);
};

afterEach(() => {
  vi.restoreAllMocks();
});

describe('error page', () => {
  it('shows a friendly 404 and hides the default message', () => {
    at(404, 'Not Found');
    expect(screen.getByText('404')).toBeTruthy();
    expect(screen.getByText('Page not found')).toBeTruthy();
    expect(screen.queryByText('Not Found')).toBeNull();
  });

  it('hides the generic internal error message', () => {
    at(500, 'Internal Error');
    expect(screen.getByText('Something went wrong')).toBeTruthy();
    expect(screen.queryByText('Internal Error')).toBeNull();
  });

  it('shows custom messages below the title', () => {
    at(503, 'Backend unreachable');
    expect(screen.getByText('Service unavailable')).toBeTruthy();
    expect(screen.getByText('Backend unreachable')).toBeTruthy();
  });

  it('titles 403', () => {
    at(403);
    expect(screen.getByText('Access denied')).toBeTruthy();
  });

  it('falls back for unknown statuses', () => {
    at(418, "I'm a teapot");
    expect(screen.getByText('Something went wrong')).toBeTruthy();
    expect(screen.getByText("I'm a teapot")).toBeTruthy();
  });

  it('goes back and links home', async () => {
    const back = vi.spyOn(history, 'back').mockImplementation(() => {});
    at(404, 'Not Found');
    await fireEvent.click(screen.getByText('Go back'));
    expect(back).toHaveBeenCalledOnce();
    expect(screen.getByText('Go home').closest('a')?.getAttribute('href')).toBe(
      '/'
    );
  });
});
