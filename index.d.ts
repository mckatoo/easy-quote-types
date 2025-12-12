export { }

type NestedKeyOf<T> = {
  [K in keyof T & string]: T[K] extends object
  ? `${K}.${NestedKeyOf<T[K]>}` | K
  : K
}[keyof T & string];

type SettingsKey = NestedKeyOf<CustomSettings>;

declare global {
  interface Window {
    electron_ipc: {
      get_logo_path: () => Promise<string>,
      app: {
        get_version: () => Promise<string>
      },
      confirm: (message: string) => Promise<boolean>,
      choice: (message: string, choices: string[]) => Promise<string>,
      save_db: () => Promise<string | void>,
      restore_db: (path: string) => Promise<void>,
      get_backup_list: () => Promise<{ date: string, path: string }[] | void>,
      delete_backup: (path: string) => Promise<void>,
      check_install_update: () => Promise<void>,
      settings: {
        get_all: () => Promise<CustomSettings | void>,
        get: (key: SettingsKey) => Promise<string | number | boolean | string[] | void>,
        set: (key: SettingsKey, value: string | number | boolean | string[]) => Promise<void>
      },
      choose_folder: () => Promise<string>,
      choose_file: (extensions?: string[]) => Promise<string>,
      update_settings: () => Promise<void>,
      copy_logo: (origin: string) => Promise<void>
    }
  }

  interface CustomSettings {
    backup: {
      auto: boolean
      interval: 30 | 120 | 360
      path: string
      qtdMax: number
    }
    update: {
      auto: boolean
      interval: 5 | 30 | 120 | 240
    }
    company: {
      name: string
      address: {
        street: string
        neighborhood: string
        city: string
        state: string
      },
      phones: string[]
    },
    color: string
  }
}