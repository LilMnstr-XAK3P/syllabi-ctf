declare module "node:fs/promises" {
  export interface Dirent {
    name: string;
    isDirectory(): boolean;
  }

  export function readFile(path: string, encoding: "utf8"): Promise<string>;
  export function readdir(
    path: string,
    options: { withFileTypes: true },
  ): Promise<Dirent[]>;
}

declare module "node:path" {
  export function extname(path: string): string;
  export function join(...paths: string[]): string;
}
