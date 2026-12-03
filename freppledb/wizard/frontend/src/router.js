/*
 * Copyright (C) 2026 by frePPLe bv
 *
 * Permission is hereby granted, free of charge, to any person obtaining
 * a copy of this software and associated documentation files (the
 * "Software"), to deal in the Software without restriction, including
 * without limitation the rights to use, copy, modify, merge, publish,
 * distribute, sublicense, and/or sell copies of the Software, and to
 * permit persons to whom the Software is furnished to do so, subject to
 * the following conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
 * LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
 * OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
 * WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE
 */

import WizardLoadView from './views/WizardLoadView.vue';
import QuickStartForecastView from './views/QuickStartForecastView.vue';
import QuickStartProductionView from './views/QuickStartProductionView.vue';
import FeaturesView from './views/FeaturesView.vue';

export const routes = [
  {
    path: '/wizard/load/',
    name: 'wizard-load',
    component: WizardLoadView,
    meta: { app: 'wizard' },
  },
  {
    path: '/wizard/load/:mode/',
    name: 'wizard-load-mode',
    component: WizardLoadView,
    meta: { app: 'wizard' },
  },
  {
    path: '/wizard/quickstart/forecast/',
    name: 'wizard-quickstart-forecast',
    component: QuickStartForecastView,
    meta: { app: 'wizard' },
  },
  {
    path: '/wizard/quickstart/production/',
    name: 'wizard-quickstart-production',
    component: QuickStartProductionView,
    meta: { app: 'wizard' },
  },
  {
    path: '/wizard/features/',
    name: 'wizard-features',
    component: FeaturesView,
    meta: { app: 'wizard' },
  },
];

export const contextPath = '/spa/api/wizard/context/';
export default { app: 'wizard', routes, contextPath };
