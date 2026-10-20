import { t } from '@spa'

export default {
  reportKey: 'freppledb.output.views.resource.OverviewReport',
  title: () => t('Resource report'),
  type: 'pivot',
  renderer: 'resource',
  editable: false,
  hasTimeBuckets: true,
  columns: [
    { name: 'resource', label: () => t('resource'), key: true },
    { name: 'description', label: () => t('description'), initiallyHidden: true },
    { name: 'category', label: () => t('category'), initiallyHidden: true },
    { name: 'type', label: () => t('type'), initiallyHidden: true },
    { name: 'constrained', label: () => t('constrained'), initiallyHidden: true },
    { name: 'maximum', label: () => t('maximum'), initiallyHidden: true },
    { name: 'cost', label: () => t('cost'), initiallyHidden: true },
    { name: 'location__name', label: () => t('location') },
    { name: 'avgutil', label: () => t('utilization %') },
  ],
  crosses: [
    { key: 'available', title: () => t('available') },
    { key: 'unavailable', title: () => t('unavailable'), initiallyHidden: true },
    { key: 'setuptime', title: () => t('setup'), initiallyHidden: true },
    { key: 'load', title: () => t('load') },
    { key: 'utilization', title: () => t('utilization %') },
    { key: 'load_confirmed', title: () => t('load confirmed') },
  ],
  defaultPreferences: { mode: 'table', page: 1 },
}
