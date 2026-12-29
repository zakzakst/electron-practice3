export type LauncherItemType = 'application' | 'folder' | 'file' | 'command';

export type LauncherItem = {
  id: string;
  title: string;
  description: string;
  type: LauncherItemType;
  keywords: string[];
};
