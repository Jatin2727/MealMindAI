import Constants from 'expo-constants'
import PostHog from 'posthog-react-native'

const rawProjectToken = Constants.expoConfig?.extra?.posthogProjectToken
const projectToken = rawProjectToken?.trim() || undefined
const rawHost = Constants.expoConfig?.extra?.posthogHost
const host = rawHost?.trim() || undefined

if (!projectToken && __DEV__) {
  console.error(
    'POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once POSTHOG_PROJECT_TOKEN is configured'
  )
}

export const posthog = projectToken
  ? new PostHog(projectToken, {
      ...(host ? { host } : {}),
      captureAppLifecycleEvents: true,
      logs: {
        serviceName: 'mealmind-mobile',
        environment: __DEV__ ? 'development' : 'production',
      },
      errorTracking: {
        autocapture: {
          uncaughtExceptions: true,
          unhandledRejections: true,
        },
      },
    })
  : null
