
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: 'https://USERNAME.github.io/REPO/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/REPO"
  },
  {
    "renderMode": 2,
    "route": "/REPO/login"
  },
  {
    "renderMode": 2,
    "route": "/REPO/dashboard"
  },
  {
    "renderMode": 2,
    "route": "/REPO/orders"
  },
  {
    "renderMode": 0,
    "route": "/REPO/orders/*"
  },
  {
    "renderMode": 2,
    "route": "/REPO/items"
  },
  {
    "renderMode": 2,
    "route": "/REPO/transactions"
  },
  {
    "renderMode": 2,
    "route": "/REPO/reports"
  },
  {
    "renderMode": 2,
    "route": "/REPO/messages"
  },
  {
    "renderMode": 2,
    "route": "/REPO/support"
  },
  {
    "renderMode": 2,
    "route": "/REPO/settings"
  },
  {
    "renderMode": 2,
    "route": "/REPO/users"
  },
  {
    "renderMode": 2,
    "redirectTo": "/REPO/login",
    "route": "/REPO/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 25018, hash: '71c51e68ac0270b2ed83985eef84fb343f227a51b9ca560f7d9203cfa1c3640c', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 17241, hash: '8fe89a9a4510b32f5787563f2eb5ecda853fef7e8672f9346d681182bcd0019a', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'reports/index.html': {size: 255, hash: '4f3a52824c517b2cb081b7948c3c73a7a6b2721f4cda17e4668a36e71b12d1e1', text: () => import('./assets-chunks/reports_index_html.mjs').then(m => m.default)},
    'transactions/index.html': {size: 255, hash: '4f3a52824c517b2cb081b7948c3c73a7a6b2721f4cda17e4668a36e71b12d1e1', text: () => import('./assets-chunks/transactions_index_html.mjs').then(m => m.default)},
    'index.html': {size: 255, hash: '4f3a52824c517b2cb081b7948c3c73a7a6b2721f4cda17e4668a36e71b12d1e1', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'users/index.html': {size: 255, hash: '4f3a52824c517b2cb081b7948c3c73a7a6b2721f4cda17e4668a36e71b12d1e1', text: () => import('./assets-chunks/users_index_html.mjs').then(m => m.default)},
    'orders/index.html': {size: 255, hash: '4f3a52824c517b2cb081b7948c3c73a7a6b2721f4cda17e4668a36e71b12d1e1', text: () => import('./assets-chunks/orders_index_html.mjs').then(m => m.default)},
    'messages/index.html': {size: 255, hash: '4f3a52824c517b2cb081b7948c3c73a7a6b2721f4cda17e4668a36e71b12d1e1', text: () => import('./assets-chunks/messages_index_html.mjs').then(m => m.default)},
    'login/index.html': {size: 128682, hash: '3b485fb948f8d7d4018572f6400a5a5232e5b0030d62e3a0de49d0b02c0744e4', text: () => import('./assets-chunks/login_index_html.mjs').then(m => m.default)},
    'settings/index.html': {size: 255, hash: '4f3a52824c517b2cb081b7948c3c73a7a6b2721f4cda17e4668a36e71b12d1e1', text: () => import('./assets-chunks/settings_index_html.mjs').then(m => m.default)},
    'items/index.html': {size: 255, hash: '4f3a52824c517b2cb081b7948c3c73a7a6b2721f4cda17e4668a36e71b12d1e1', text: () => import('./assets-chunks/items_index_html.mjs').then(m => m.default)},
    'dashboard/index.html': {size: 255, hash: '4f3a52824c517b2cb081b7948c3c73a7a6b2721f4cda17e4668a36e71b12d1e1', text: () => import('./assets-chunks/dashboard_index_html.mjs').then(m => m.default)},
    'support/index.html': {size: 255, hash: '4f3a52824c517b2cb081b7948c3c73a7a6b2721f4cda17e4668a36e71b12d1e1', text: () => import('./assets-chunks/support_index_html.mjs').then(m => m.default)},
    'styles-V2RGN3WD.css': {size: 9389, hash: 'UxS8lAW54lM', text: () => import('./assets-chunks/styles-V2RGN3WD_css.mjs').then(m => m.default)}
  },
};
