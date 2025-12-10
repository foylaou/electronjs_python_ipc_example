// types/electron.d.ts
// This file needs to be placed in `src/types/electron.d.ts`
// And `tsconfig.json` needs to include `types/electron.d.ts` in its `include` array.

export interface IElectronAPI {
  minimize: () => void;
  maximize: () => void;
  close: () => void;
  platform: 'darwin' | 'win32' | 'linux' | 'aix' | 'freebsd' | 'openbsd' | 'sunos';
}

// Define the simplified IPC interface for the agent
export interface IAgentAPI {
  chat: (query: string) => Promise<{ success: boolean; message?: string; error?: string; received_query?: string }>;
  agentInfo: () => Promise<{ success: boolean; info?: any; error?: string }>;
}

declare global {
  interface Window {
    electron: IElectronAPI;
    agent: IAgentAPI; // Renamed from bankAgent to agent
  }
}