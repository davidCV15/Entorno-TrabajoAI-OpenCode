import { Plugin } from "@opencode/plugin";
import { execSync } from "node:child_process";
import { homedir } from "node:os";
import { join } from "node:path";

/**
 * Adaptador fino del hook de bloqueos de Python para el plugin V2 de OpenCode.
 *
 * Ejecuta .opencode/hooks/bloqueos.py por stdin (mismo contrato que el hook
 * PreToolUse de Claude Code) y lanza un error si sale con código 2, para que
 * OpenCode no ejecute el comando y le devuelva el motivo al agente.
 *
 * Requisito: python3 disponible. Si falta, falla cerrado (corta el comando con
 * un mensaje claro) en vez de dejar pasar todo en silencio.
 *
 * En Windows, si python3 no está en el PATH (los alias de la Microsoft Store
 * pueden interferir), se busca en las rutas de instalación habituales.
 */

export default Plugin.define({
  id: "bloqueos",
  async setup(ctx) {
    const python = await encontrarPython();
    const projectDir = ctx.location.directory;

    // Red para herramientas con campo "command" (Bash, Code Mode, etc.).
    await ctx.tool.hook("execute.before", (event) => {
      const comando = (event.input as { command?: string })?.command;
      if (typeof comando === "string") {
        return ejecutarHook(python, comando, projectDir);
      }
    });

    // Shell real: command y cwd de verdad.
    await ctx.shell.hook("create.before", (event) => {
      return ejecutarHook(python, event.command, event.cwd);
    });
  },
});

const RUTAS_PYTHON_WINDOWS = [
  join(homedir(), "AppData", "Local", "Programs", "Python", "Python312", "python.exe"),
  join(homedir(), "AppData", "Local", "Programs", "Python", "Python311", "python.exe"),
  join(homedir(), "AppData", "Local", "Programs", "Python", "Python310", "python.exe"),
  join(homedir(), "AppData", "Local", "Programs", "Python", "Python39", "python.exe"),
  "C:\\Program Files\\Python312\\python.exe",
  "C:\\Program Files\\Python311\\python.exe",
  "C:\\Program Files\\Python310\\python.exe",
  "C:\\Python312\\python.exe",
  "C:\\Python311\\python.exe",
  "C:\\Python310\\python.exe",
];

async function encontrarPython(): Promise<string> {
  // 1. Intentar intérpretes por nombre (resuelve desde PATH).
  for (const c of ["python3", "python", "py"]) {
    try {
      execSync(`${c} --version`, { stdio: "ignore", timeout: 3000 });
      return c;
    } catch {
      // sigue al siguiente
    }
  }

  // 2. En Windows, buscar en rutas de instalación habituales.
  for (const ruta of RUTAS_PYTHON_WINDOWS) {
    try {
      execSync(`"${ruta}" --version`, { stdio: "ignore", timeout: 3000 });
      return ruta;
    } catch {
      // sigue al siguiente
    }
  }

  throw new Error(
    "No se encontró python3 en el PATH ni en las rutas de instalación habituales. " +
      "El harness de bloqueos no puede ejecutarse sin Python. " +
      "Instala Python 3.10+ y asegúrate de que quede en el PATH."
  );
}

async function ejecutarHook(python: string, comando: string, cwd: string): Promise<void> {
  const entrada = JSON.stringify({
    tool_name: "Bash",
    tool_input: { command: comando },
    cwd,
  });
  try {
    execSync(python, [".opencode/hooks/bloqueos.py"], {
      input: entrada,
      cwd,
      encoding: "utf8",
      timeout: 10_000,
      stdio: ["pipe", "pipe", "pipe"],
    });
  } catch (err: any) {
    // Código 2 = bloqueo del hook.
    if (err.status === 2) {
      const motivo = err.stderr ? err.stderr.toString().trim() : "comando bloqueado por el harness";
      throw new Error(`BLOQUEADO por .opencode/hooks/bloqueos.py: ${motivo}`);
    }
    // Cualquier otro error (Python faltante, etc.) también se trata como bloqueo.
    throw new Error(
      `BLOQUEADO por .opencode/hooks/bloqueos.py: ${err.message || "error ejecutando el hook de bloqueos"}`
    );
  }
}
