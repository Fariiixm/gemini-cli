/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

export class JsonFormatter {
  format(response: string): string {
    const output = {
      response,
    };
    return JSON.stringify(output, null, 2);
  }
}
