/*
 * SPDX-FileCopyrightText: 2025 Frepple bv
 * SPDX-License-Identifier: MIT
 */

import FloatingVue from 'floating-vue';
import 'floating-vue/dist/style.css';
import './floating-vue-theme.css';

export const floatingVueOptions = {
  themes: {
    tooltip: {
      placement: 'top',
      triggers: ['hover', 'focus', 'touch'],
      delay: {
        show: 500,
        hide: 100,
      },
      preventOverflow: true,
      flip: true,
      shift: true,
      overflowPadding: 0,
      arrowPadding: 0,
      arrowOverflow: true,
      container: 'body',
      strategy: 'absolute',
    },
  },
};

export default FloatingVue;
