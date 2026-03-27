type LogLevelType = 'INFO' | 'WARN' | 'ERROR' | 'DEBUG';

const LogLevel: Record<LogLevelType, LogLevelType> = Object.freeze({
  INFO: 'INFO',
  WARN: 'WARN',
  ERROR: 'ERROR',
  DEBUG: 'DEBUG',
});

function formatMessage(level: LogLevelType, message: string): string {
  const timestamp: string = new Date().toISOString();
  return `[${timestamp}] [${level}] ${message}`;
}

export const Logger = {
  info(message: string): void {
    console.log(formatMessage(LogLevel.INFO, message));
  },

  warn(message: string): void {
    console.warn(formatMessage(LogLevel.WARN, message));
  },

  error(message: string): void {
    console.error(formatMessage(LogLevel.ERROR, message));
  },

  debug(message: string): void {
    if (process.env.DEBUG === 'true') {
      console.log(formatMessage(LogLevel.DEBUG, message));
    }
  },

  step(testId: string, description: string): void {
    console.log(formatMessage(LogLevel.INFO, `${testId} - ${description}`));
  },
};