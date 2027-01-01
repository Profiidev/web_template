<script lang="ts">
  import { page } from '$app/state';
  import { Button } from '@profidev/pleiades/components/ui/button';

  const titles: Record<number, string> = {
    403: 'Access denied',
    404: 'Page not found',
    500: 'Something went wrong',
    503: 'Service unavailable'
  };
  // SvelteKit's generic messages add nothing beyond the friendly title
  const defaultMessages = ['Not Found', 'Internal Error'];

  let title = $derived(titles[page.status] ?? 'Something went wrong');
  let message = $derived(page.error?.message);
  let showMessage = $derived(!!message && !defaultMessages.includes(message));
</script>

<svelte:head>
  <title>{page.status} - {'{{project-name}}'}</title>
</svelte:head>

<div
  class="flex h-full flex-col items-center justify-center gap-2 p-4 text-center"
>
  <p class="text-7xl font-bold">{page.status}</p>
  <h1 class="text-2xl font-semibold">{title}</h1>
  {#if showMessage}
    <p class="text-muted-foreground">{message}</p>
  {/if}
  <div class="mt-4 flex gap-2">
    <Button
      variant="outline"
      class="cursor-pointer"
      onclick={() => history.back()}
    >
      Go back
    </Button>
    <Button href="/">Go home</Button>
  </div>
</div>
