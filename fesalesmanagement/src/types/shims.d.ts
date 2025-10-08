/* Global shims for modules without TypeScript types and path aliases */

declare module '@/ *';
declare module '*';
declare module 'clsx';
declare module 'react-hot-toast';
declare module 'lucide-react';

// Allow imports using @/ alias
declare module '@/*';
