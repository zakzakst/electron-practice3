import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('ipc', {
  // ipcSample: () => {
  //   return ipcRenderer.invoke("ipc-sample");
  // },
  runLauncherAction: (actionId: string) => {
    return ipcRenderer.invoke('run-launcher-action', actionId);
  },
});
