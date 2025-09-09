/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import { JsonFormatter } from './json-formatter.js';
import { expect, describe, it } from 'vitest';

describe('JsonFormatter', () => {
  it('should format the response as JSON', () => {
    const formatter = new JsonFormatter();
    const response = 'This is a test response.';
    const formatted = formatter.format(response);
    const expected = {
      response,
    };
    expect(JSON.parse(formatted)).toEqual(expected);
  });
});
