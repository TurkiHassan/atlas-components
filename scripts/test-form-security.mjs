import assert from 'node:assert/strict';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { useForm } from '@mantine/form';

const marker = '__atlas_security_regression__';
const original = Object.prototype.toString[marker];
let form;
function FormProbe() {
  form = useForm({ initialValues: { safe: 'ok' } });
  return null;
}
try {
  renderToString(React.createElement(FormProbe));
  form.setFieldValue(`toString.${marker}`, true);
  assert.equal(Object.prototype.toString[marker], original, 'Untrusted field paths must not mutate inherited objects');
  console.log('Form inherited-path pollution regression: passed');
} finally {
  if (original === undefined) delete Object.prototype.toString[marker];
}
