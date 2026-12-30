import { app, shell } from 'electron';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { LauncherActionId, LauncherActionResult } from '@/types/launcher';

const execFileAsync = promisify(execFile);

const runLauncherActionExec = async (
  actionId: LauncherActionId,
): Promise<LauncherActionResult> => {
  try {
    switch (actionId) {
      case 'open-calculator': {
        if (process.platform === 'win32') {
          await execFileAsync('calc.exe');
        } else if (process.platform === 'darwin') {
          await execFileAsync('open', ['-a', 'Calculator']);
        } else if (process.platform === 'linux') {
          await execFileAsync('gnome-calculator');
        } else {
          return {
            success: false,
            message: 'このOSには対応していません。',
          };
        }

        return {
          success: true,
          message: '電卓を起動しました。',
        };
      }

      case 'open-documents': {
        const documentsPath = app.getPath('documents');
        const error = await shell.openPath(documentsPath);
        if (error) {
          throw new Error(error);
        }
        return {
          success: true,
          message: 'Documentsフォルダを開きました。',
        };
      }

      default: {
        return {
          success: false,
          message: '許可されていないアクションです。',
        };
      }
    }
  } catch (error) {
    console.error('Launcher action error:', error);

    return {
      success: false,
      message: 'アクションの実行に失敗しました。',
    };
  }
};

export const runLauncherAction = async (
  _event: Electron.IpcMainInvokeEvent,
  actionId: string,
) => {
  const allowedActionIds: LauncherActionId[] = [
    'open-calculator',
    'open-documents',
  ];

  if (!allowedActionIds.includes(actionId as LauncherActionId)) {
    return {
      success: false,
      message: '許可されていないアクションです。',
    };
  }

  return runLauncherActionExec(actionId as LauncherActionId);
};
