import { execSync } from "child_process";
import { writeFile } from "fs/promises";
import type { CustomActionConfig, NodePlopAPI } from "node-plop";
import { resolve } from "path";

export interface PackageActionConfig extends CustomActionConfig<"package"> {
  destination: string;
  dependencies: string[];
  devDependencies: string[];
  devEngines: {
    runtime: {
      name: string;
      version?: string;
    };
    packageManager: {
      name: string;
      version?: string;
    };
  };
}

export default function PlopPackageAction(plop: NodePlopAPI) {
  plop.setDefaultInclude({ actionTypes: true });
  plop.setActionType(
    "package",
    async (
      answers,
      {
        destination = "./",
        dependencies = [],
        devDependencies = [],
        devEngines = { packageManager: { name: "npm" } },
        ...config
      },
    ) => {
      const pm = devEngines.packageManager.name;
      const cwd = resolve(process.cwd(), destination);
      const filename = "package.json";
      const path = resolve(cwd, filename);
      const deps = dependencies.join(" ");
      const devs = devDependencies.join(" ");
      const manifest = { ...config, devEngines };
      const json = JSON.stringify(render(manifest, answers));

      await writeFile(path, json, "utf8");

      execSync(`${pm} add ${deps}`, { cwd });
      execSync(`${pm} add -D ${devs}`, { cwd });

      return filename;
    },
  );

  function render(json: Record<string, any>, data: any) {
    let result: Record<string, any> = {};

    for (const [key, value] of Object.entries(json)) {
      if (typeof value === "string") {
        result[key] = plop.renderString(value, data);
      } else if (typeof value === "object") {
        result[key] = render(value, data);
      } else {
        result[key] = value;
      }
    }

    return result;
  }
}
