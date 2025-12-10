import { contextBridge, ipcRenderer } from 'electron';

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electron', {
    minimize: () => ipcRenderer.send('window-minimize'),
    maximize: () => ipcRenderer.send('window-maximize'),
    close: () => ipcRenderer.send('window-close'),
    platform: process.platform,
});

// Expose Simplified Agent API
contextBridge.exposeInMainWorld('agent', {
    // Agent Chat - Simple echo or processed query
    chat: (query: string) =>
        ipcRenderer.invoke('agent:chat', { query }),

    // Get agent info
    agentInfo: () =>
        ipcRenderer.invoke('agent:get-info'),
});