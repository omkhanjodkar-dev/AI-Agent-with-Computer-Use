# This is a placeholder for the plugin logic.
# It would use OCR and input control to fill a web form.

import pyautogui
import time

def fill_form():
    # 1. Focus Chrome (this is a simplification)
    # In a real scenario, we'd find the window or be activated by a hotkey.

    # 2. Find form fields using OCR (mocked for now)
    first_name_field = (200, 300) # Example coordinate
    last_name_field = (200, 350)  # Example coordinate
    submit_button = (200, 450)    # Example coordinate

    # 3. Fill the form
    pyautogui.click(first_name_field)
    time.sleep(0.5)
    pyautogui.write("John", interval=0.1)

    pyautogui.click(last_name_field)
    time.sleep(0.5)
    pyautogui.write("Doe", interval=0.1)

    # 4. Submit
    pyautogui.click(submit_button)

if __name__ == "__main__":
    # This script would be called by the agent runtime
    # with appropriate context and permissions.
    print("Executing mock form fill...")
    fill_form()
    print("Mock form fill complete.")
