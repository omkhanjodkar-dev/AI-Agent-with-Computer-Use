# Architecture

The Desktop AI Agent follows a modular, multi-process architecture to ensure security, stability, and performance.

```
+--------------------------------------------------------------------+
|   GUI (React + TypeScript + Tauri) / CLI (Rust)                    |
|   (User Interface Layer)                                           |
+--------------------------------------------------------------------+
      ^
      | IPC (JSON-RPC via Tauri Commands or Local Socket)
      v
+--------------------------------------------------------------------+
|   Core Bridge (Rust / Tauri Backend)                               |
|   - Manages Permissions                                            |
|   - Spawns & Manages Workers                                       |
|   - Exposes Native OS Functions (e.g., input control)              |
|   - Handles Plugin Loading & Communication                         |
+--------------------------------------------------------------------+
      ^
      | Stdin/Stdout or Sockets
      v
+--------------------------------------------------------------------+
|   Runtime Workers (Sandboxed Processes)                            |
|                                                                    |
|   +------------------------+    +------------------------+         |
|   |   Python Worker        |    |   Node.js Worker       |         |
|   |   - pynput, pyautogui  |    |   - nut.js, robot.js   |         |
|   |   - opencv, tesseract  |    |   (for JS-based plugins)|         |
|   +------------------------+    +------------------------+         |
+--------------------------------------------------------------------+
```

## Components

1.  **GUI (Frontend)**: A web-based user interface built with React and TypeScript, running inside a Tauri webview. It provides the main dashboard, activity logs, and permission prompts.

2.  **CLI**: A native command-line interface for power users and scripting. It connects to the same Core Bridge as the GUI.

3.  **Core Bridge (Backend)**: A Rust application that serves as the central hub. It's responsible for:
    *   **Security**: Enforcing permissions for all sensitive operations.
    *   **Orchestration**: Managing the lifecycle of runtime workers.
    *   **Native Access**: Providing a secure bridge to low-level OS APIs for tasks like simulating mouse and keyboard input.

4.  **Runtime Workers**: Isolated processes that execute the actual automation logic. Running them in separate sandboxes prevents a faulty or malicious plugin from crashing the entire agent or accessing unauthorized resources.
    *   The **Python Worker** is the primary choice for complex tasks involving computer vision or data science libraries.

5.  **Plugins**: Self-contained modules that extend the agent's capabilities. They define their required permissions in a manifest file and run within the sandboxed worker environments.
