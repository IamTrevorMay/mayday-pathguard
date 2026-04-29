/**
 * Minimal SDK shim — provides definePlugin for standalone builds.
 */

export interface PluginDefinition<TConfig = Record<string, unknown>> {
  activate: (ctx: any) => Promise<void> | void;
  deactivate?: (ctx: any) => Promise<void> | void;
  commands?: Record<string, (ctx: any) => Promise<any> | any>;
}

export interface PluginContext {
  pluginId: string;
  services: any;
  config: Record<string, unknown>;
  log: { info: (...args: any[]) => void; warn: (...args: any[]) => void; error: (...args: any[]) => void; debug: (...args: any[]) => void };
  data: any;
  ui: { showToast: (msg: string, type?: string) => void; showProgress: (label: string, progress: number) => void; hideProgress: () => void; pushToPanel: (type: string, data: any) => void };
  dataDir: string;
  onEvent: (type: string, handler: (data: unknown) => void) => any;
}

export function definePlugin<TConfig = Record<string, unknown>>(
  definition: PluginDefinition<TConfig>
): PluginDefinition<TConfig> {
  if (typeof definition.activate !== 'function') {
    throw new Error('Plugin must define an activate() function');
  }
  if (definition.commands) {
    for (const [id, handler] of Object.entries(definition.commands)) {
      if (typeof handler !== 'function') {
        throw new Error(`Command "${id}" must be a function`);
      }
    }
  }
  return definition;
}
