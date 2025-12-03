import sys
import json
import pyautogui

def execute_command(command):
    action = command.get('action')
    if action == 'type_text':
        text = command.get('text', '')
        pyautogui.write(text)
        return {"status": "success", "message": f"Typed: {text}"}
    elif action == 'move_to':
        x = command.get('x')
        y = command.get('y')
        pyautogui.moveTo(x, y)
        return {"status": "success", "message": f"Moved to ({x}, {y})"}
    else:
        return {"status": "error", "message": f"Unknown action: {action}"}

def main():
    for line in sys.stdin:
        try:
            command = json.loads(line)
            result = execute_command(command)
        except json.JSONDecodeError:
            result = {"status": "error", "message": "Invalid JSON"}
        except Exception as e:
            result = {"status": "error", "message": str(e)}
        
        print(json.dumps(result))
        sys.stdout.flush()

if __name__ == "__main__":
    main()
