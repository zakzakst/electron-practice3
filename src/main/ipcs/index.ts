import { ipcMain } from 'electron';
// import { ipcSample } from './ipcSample';
import { runLauncherAction } from './runLauncherAction';

export const ipcMainInit = () => {
  // ipcMain.handle('ipc-sample', ipcSample);
  ipcMain.handle('run-launcher-action', runLauncherAction);
};
