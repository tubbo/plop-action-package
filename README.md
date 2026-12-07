# plop-action-package

A [PlopJS](https://plopjs.com) action that generates a `package.json` file and
installs dependencies using your choice of package manager.

## Usage

```typescript
import type { NodePlopAPI } from "node-plop";

export default function Plopfile(plop: NodePlopAPI) {
  plop.load("plop-action-package");
  plop.setGenerator("generator-name", {
    prompts: [
      {
        name: "name",
        type: "input"
      },
      // ...
    ],
    actions: [
      {
        type: "package",
        // Define your `package.json` in plain javascript,
        // with support for Handlebars templates.
        name: "{{ dashCase name }}",
        version: "0.0.0",
        type: "module",
        devEngines: {
          // The `packageManager` field is used to determine the commands to run
          packageManager: {
            name: "pnpm"
          }
        },
        // Define dependency requirements using the same syntax as the CLI.
        // They'll be installed using the package manager defined above.
        dependencies: ["react", "lodash@4.17.14"],
        devDependencies: ["typescript@^7"],
      }
    ]
  })
}
```
