/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import type { SessionMetrics } from '../telemetry/uiTelemetry.js';

export class JsonFormatter {
  format(response: string, stats?: SessionMetrics): string {
    const output = {
      response,
      ...(stats && { stats }),
    };
    return JSON.stringify(output, null, 2);
  }
}
