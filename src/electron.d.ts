import type { LauncherActionId } from './types/launcher';

export {};

declare global {
  interface Window {
    ipc: {
      // ipcSample: () => Promise<string>;
      runLauncherAction: (actionId: LauncherActionId) => Promise<{
        success: boolean;
        message: string;
      }>;
    };
  }
}
