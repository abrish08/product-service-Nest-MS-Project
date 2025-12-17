import type { SequelizeModuleOptions } from '@nestjs/sequelize';
import { ConfigService } from '@nestjs/config';
import { join } from 'path';
import { readdir } from 'fs/promises';
import { Model, ModelCtor } from 'sequelize-typescript';
import { pathToFileURL } from 'url';

/**
 * Recursively get all files ending with *.model.ts or *.model.js
 */
async function getAllModelFiles(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const files: string[] = [];

  for (const entry of entries) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await getAllModelFiles(fullPath)));
    } else if (
      entry.isFile() &&
      (entry.name.endsWith('.model.ts') || entry.name.endsWith('.model.js'))
    ) {
      files.push(fullPath);
    }
  }

  return files;
}

/**
 * Type guard to check if a value is a Sequelize Model constructor
 */
function isModelCtor(value: unknown): value is ModelCtor<Model> {
  return typeof value === 'function' && value.prototype instanceof Model;
}

export const getSequelizeConfig = async (
  config: ConfigService,
): Promise<SequelizeModuleOptions> => {
  const rootDir = join(__dirname, '..'); // scan src folder
  const modelFiles = await getAllModelFiles(rootDir);

  const models: ModelCtor<Model>[] = [];

  for (const file of modelFiles) {
    try {
      // safely import module
      const importedModule = (await import(pathToFileURL(file).href)) as Record<
        string,
        unknown
      >;

      // default export or first named export
      const candidate =
        importedModule.default ?? Object.values(importedModule)[0];

      if (isModelCtor(candidate)) {
        models.push(candidate);
      } else {
        console.warn(`Skipped non-model file: ${file}`);
      }
    } catch (err) {
      console.warn(`Failed to import ${file}: ${(err as Error).message}`);
    }
  }

  return {
    dialect: 'postgres',
    host: config.get<string>('DB_HOST', 'localhost'),
    port: config.get<number>('DB_PORT', 5432),
    username: config.get<string>('DB_USER', 'postgres'),
    password: config.get<string>('DB_PASS', 'postgres'),
    database: config.get<string>('DB_NAME', 'app_db'),
    models,
    autoLoadModels: true,
    synchronize: true,
    logging: false,
    define: {
      timestamps: true,
      underscored: true,
      freezeTableName: false,
    },
    sync: {
      alter: true,
    },
  };
};
