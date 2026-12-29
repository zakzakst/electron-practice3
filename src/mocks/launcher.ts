import { LauncherItem } from '@/types/launcher';

export const LauncherItemsMock: LauncherItem[] = [
  {
    id: 'calculator',
    title: '電卓',
    description: '計算アプリケーション',
    type: 'application',
    keywords: ['calculator', 'calc', '計算'],
  },
  {
    id: 'documents',
    title: 'Documents',
    description: 'ドキュメントフォルダ',
    type: 'folder',
    keywords: ['documents', 'folder', 'フォルダ'],
  },
  {
    id: 'readme',
    title: 'README.md',
    description: 'プロジェクトの説明ファイル',
    type: 'file',
    keywords: ['readme', 'markdown', 'ファイル'],
  },
  {
    id: 'settings',
    title: '設定',
    description: 'Quick Launcherの設定',
    type: 'command',
    keywords: ['settings', 'config', '設定'],
  },
];
