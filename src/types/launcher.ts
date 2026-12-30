export type LauncherItemType = 'application' | 'folder' | 'file' | 'command';

export type LauncherActionId = 'open-calculator' | 'open-documents';

export type LauncherActionResult = {
  success: boolean;
  message: string;
};

export type LauncherItem = {
  id: string;
  title: string;
  description: string;
  type: LauncherItemType;
  keywords: string[];
  actionId?: LauncherActionId;
};
