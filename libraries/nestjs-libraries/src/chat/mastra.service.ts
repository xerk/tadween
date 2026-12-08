import { Mastra } from '@mastra/core/mastra';
import { ConsoleLogger } from '@mastra/core/logger';
import { pStore } from '@gitroom/nestjs-libraries/chat/mastra.store';
import { Injectable } from '@nestjs/common';
import { LoadToolsService } from '@gitroom/nestjs-libraries/chat/load.tools.service';
import { Observability } from '@mastra/observability';
import { PosthogExporter } from '@mastra/posthog';

// PostHog AI Observability for the agent: traces, generations and tool spans.
// Skipped when PostHog is not configured (same env vars as track.service.ts).
const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const posthogHost = process.env.NEXT_PUBLIC_POSTHOG_HOST;

@Injectable()
export class MastraService {
  static mastra: Mastra;
  constructor(private _loadToolsService: LoadToolsService) {}
  async mastra() {
    MastraService.mastra =
      MastraService.mastra ||
      new Mastra({
        storage: pStore,
        agents: {
          postiz: await this._loadToolsService.agent(),
        },
        logger: new ConsoleLogger({
          level: 'info',
        }),
        ...(posthogKey && posthogHost
          ? {
              observability: new Observability({
                configs: {
                  posthog: {
                    serviceName: 'tadween',
                    // the copilot controller puts the user id in the request
                    // context, it becomes the PostHog distinct id
                    requestContextKeys: ['userId'],
                    exporters: [
                      new PosthogExporter({
                        apiKey: posthogKey,
                        host: posthogHost,
                      }),
                    ],
                  },
                },
              }),
            }
          : {}),
      });

    return MastraService.mastra;
  }
}
