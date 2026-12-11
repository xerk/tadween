import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from '@nestjs/common';
import {
  AuthorizationActions,
  FREE_PLAN_AI_MESSAGE,
  Sections,
  SubscriptionException,
} from '@gitroom/backend/services/auth/permissions/permission.exception.class';

@Catch(SubscriptionException)
export class SubscriptionExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const status = exception.getStatus();
    const error: { section: Sections; action: AuthorizationActions } =
      exception.getResponse() as any;

    const message = getErrorMessage(error);

    response.status(status).json({
      statusCode: status,
      message,
      // Which limit refused the action, so the app can open the right paywall
      section: error.section,
      url: process.env.FRONTEND_URL + '/billing',
    });
  }
}

const getErrorMessage = (error: {
  section: Sections;
  action: AuthorizationActions;
}) => {
  switch (error.section) {
    case Sections.POSTS_PER_MONTH:
      switch (error.action) {
        default:
          return 'You have reached the maximum number of posts for your subscription. Please upgrade your subscription to add more posts.';
      }
    case Sections.CHANNEL:
      switch (error.action) {
        default:
          return 'You have reached the maximum number of channels for your subscription. Please upgrade your subscription to add more channels.';
      }
    case Sections.WEBHOOKS:
      switch (error.action) {
        default:
          return 'You have reached the maximum number of webhooks for your subscription. Please upgrade your subscription to add more webhooks.';
      }
    case Sections.VIDEOS_PER_MONTH:
      switch (error.action) {
        default:
          return 'You have reached the maximum number of generated videos for your subscription. Please upgrade your subscription to generate more videos.';
      }
    case Sections.TEAM_MEMBERS:
      return 'Your subscription does not include more team members. Please upgrade your subscription to invite more people.';
    case Sections.AI:
      return 'Your subscription does not include AI features. Please upgrade your subscription to use them.';
    case Sections.FREE_PLAN_AI:
      return `${FREE_PLAN_AI_MESSAGE}.`;
    case Sections.AI_CREDITS:
      return "You've used your AI credits this month. Buy more credits or upgrade your plan to keep using AI.";
    case Sections.IMPORT_FROM_CHANNELS:
      return 'Your subscription does not include importing from channels. Please upgrade your subscription to use it.';
    case Sections.CLIPPING_MINUTES:
      switch (error.action) {
        default:
          return 'You have used all the clipping minutes of your subscription for this month. Please upgrade your subscription to clip more videos.';
      }
    case Sections.AUTO_POST:
      switch (error.action) {
        default:
          return 'Auto Post is not included in your subscription. Please upgrade your subscription to use Auto Post.';
      }
  }
};
