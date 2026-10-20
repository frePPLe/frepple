import { t } from '@spa'

export default {
  reportKey: 'freppledb.input.views.capacity.ResourceList',
  title: () => t('resources'),
  editable: true,
  filterable: true,
  frozenColumns: 1,
  defaultSort: [0, 'asc'],
  columns: [
    { name: 'name', label: () => t('name'), formatter: 'detail', key: true },
    { name: 'description', label: () => t('description') },
    { name: 'category', label: () => t('category'), initiallyHidden: true },
    { name: 'type', label: () => t('type') },
    { name: 'constrained', label: () => t('constrained') },
    { name: 'maximum', label: () => t('maximum') },
    { name: 'cost', label: () => t('cost'), initiallyHidden: true },
    { name: 'lastmodified', label: () => t('last modified') },
  ],
  defaultPreferences: { rows: null, page: 1 },
}
