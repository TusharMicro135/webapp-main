const express = require('express');

const router = express.Router();

router.post('/auth/login', (_request, response) => {
  response.json({
    fixture: 'dummy-placeholder',
    sessionToken: 'placeholder-session-token-not-for-production',
    note: 'Dummy fixture response only. This value is not a real credential.',
  });
});

router.get('/users/:id', (request, response) => {
  response.json({
    fixture: 'dummy-placeholder',
    id: request.params.id || 'placeholder-user-id',
    displayName: 'Placeholder User',
    note: 'Dummy fixture record; not a real person.',
  });
});

router.get('/invoices', (_request, response) => {
  response.json({
    fixture: 'dummy-placeholder',
    invoices: [{
      id: 'placeholder-invoice-001',
      status: 'placeholder-only',
      amountMinorUnits: 0,
    }],
  });
});

router.get('/notifications', (_request, response) => {
  response.json({
    fixture: 'dummy-placeholder',
    enabled: false,
    note: 'Dummy fixture preference; no notification service is connected.',
  });
});

module.exports = router;
