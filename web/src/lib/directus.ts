import { createDirectus, rest, authentication } from '@directus/sdk';
import type { DirectusSchema } from '@/lib/types';

export const directus = createDirectus<DirectusSchema>(
  process.env.NEXT_PUBLIC_DIRECTUS_URL!
)
  .with(authentication('cookie', { credentials: 'include' }))
  .with(rest({ credentials: 'include' }));
