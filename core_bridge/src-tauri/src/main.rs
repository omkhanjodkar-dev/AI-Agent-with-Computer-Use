#![cfg_attr(
    all(not(debug_assertions), target_os = "windows"),
    windows_subsystem = "windows"
)]

use enigo::*
;
use std::process::Command;

#[tauri::command]
fn move_mouse(x: i32, y: i32) -> String {
    let mut enigo = Enigo::new();
    enigo.mouse_move_to(x, y);
    format!("Mouse moved to ({}, {})", x, y)
}

#[tauri::command]
fn press_key(key: &str) -> String {
    let mut enigo = Enigo::new();
    // We can improve this with a more robust key mapping
    if key.len() == 1 {
        enigo.key_click(Key::Layout(key.chars().next().unwrap()));
        format!("Key '{}' pressed", key)
    } else {
        // Handle special keys later
        format!("Special key '{}' not yet supported", key)
    }
}

#[tauri::command]
fn run_demo_notepad() -> String {
    #[cfg(target_os = "windows")]
    {
        Command::new("notepad.exe")
            .spawn()
            .expect("Failed to start notepad");
    }
    #[cfg(target_os = "macos")]
    {
        Command::new("open")
            .arg("-a")
            .arg("TextEdit")
            .spawn()
            .expect("Failed to start TextEdit");
    }
    #[cfg(target_os = "linux")]
    {
        // This assumes a common text editor. Might need configuration.
        Command::new("gedit")
            .spawn()
            .or_else(|_| Command::new("kate").spawn())
            .expect("Failed to start a text editor");
    }

    // Give the app a moment to open
    std::thread::sleep(std::time::Duration::from_secs(2));

    let mut enigo = Enigo::new();
    enigo.key_sequence_parse("hello from the agent");

    // We will skip saving for this initial demo to avoid file path issues
    // and focus on input simulation.

    "Notepad demo executed: Typed 'hello from the agent'.".to_string()
}

fn main() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![
            move_mouse,
            press_key,
            run_demo_notepad
        ])
        .run(tauri::generate_context!()) 
        .expect("error while running tauri application");
}