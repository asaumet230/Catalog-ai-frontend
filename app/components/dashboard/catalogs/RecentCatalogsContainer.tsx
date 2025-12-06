'use client';

import { RecentCatalogs } from './RecentCatalogs';
import type { CatalogListItem } from '@/app/interfaces';

interface RecentCatalogsContainerProps {
  catalogs: CatalogListItem[];
}

export function RecentCatalogsContainer({ catalogs }: RecentCatalogsContainerProps) {
  const handleDelete = (id: string) => {
    // TODO: Implement delete logic with API call
    console.log('Delete catalog:', id);
  };

  const handleDownload = (id: string) => {
    // TODO: Implement download logic with API call
    console.log('Download catalog:', id);
  };

  return (
    <RecentCatalogs
      catalogs={catalogs}
      onDelete={handleDelete}
      onDownload={handleDownload}
    />
  );
}
