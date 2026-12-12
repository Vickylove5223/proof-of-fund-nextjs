import { initBotId } from 'botid/client/core';

// BotID protects the routes listed here. This site currently has no
// form/API endpoints, so the list is empty. When you add one (for example a
// contact form handler at /api/contact), list it here and call
// `checkBotId()` from 'botid/server' inside that route handler.
initBotId({
  protect: [
    // { path: '/api/contact', method: 'POST' },
  ],
});
