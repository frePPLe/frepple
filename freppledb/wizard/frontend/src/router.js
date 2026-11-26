import WizardLoadView from './views/WizardLoadView.vue'
import QuickStartForecastView from './views/QuickStartForecastView.vue'
import QuickStartProductionView from './views/QuickStartProductionView.vue'
import FeaturesView from './views/FeaturesView.vue'

export const routes = [
  { path: '/wizard/load/', name: 'wizard-load', component: WizardLoadView, meta: { app: 'wizard' } },
  { path: '/wizard/load/:mode/', name: 'wizard-load-mode', component: WizardLoadView, meta: { app: 'wizard' } },
  { path: '/wizard/quickstart/forecast/', name: 'wizard-quickstart-forecast', component: QuickStartForecastView, meta: { app: 'wizard' } },
  { path: '/wizard/quickstart/production/', name: 'wizard-quickstart-production', component: QuickStartProductionView, meta: { app: 'wizard' } },
  { path: '/wizard/features/', name: 'wizard-features', component: FeaturesView, meta: { app: 'wizard' } },
]

export const contextPath = '/spa/api/wizard/context/'
export default { app: 'wizard', routes, contextPath }
