#!/usr/bin/env python3


import sys
import json
import os


sys.stdout.reconfigure(encoding='utf-8')
sys.stderr.reconfigure(encoding='utf-8')

from agent.agent import AI_Agent
# import requests # Not needed with simplified agent

class IPCServer:

    # validate_api_key is not needed for a minimalist template
    # def validate_api_key(api_key: str) -> bool:
    #     ...

    def __init__(self):
        try:
            self.agent = AI_Agent() # Renamed bank_agent to agent for generality
            sys.stderr.write("AI Agent initialized successfully\n")
            sys.stderr.flush()
        except Exception as e:
            sys.stderr.write(f"Error: Failed to initialize AI Agent: {e}\n")
            sys.stderr.flush()
            self.agent = None

    def handle_request(self, request: dict) -> dict:

        action = request.get("action")

        try:
            # AI Chat - Process natural language query
            if action == "ai_chat":
                query = request.get("query")
                if not query:
                    return {"success": False, "error": "Missing query"}

                # Use the simplified agent's process_query
                result = self.agent.process_query(query)
                return result

            # Agent Info
            elif action == "agent_info": # Renamed from bank_agent_info
                result = self.agent.roles()
                return {"success": True, "info": result}

            # Unknown action
            else:
                return {"success": False, "error": f"Unknown action: {action}"}

        except Exception as e:
            return {"success": False, "error": str(e)}

    def run(self):
        "; -  stdin &e stdout"
        sys.stderr.write("IPC Server started\n")
        sys.stderr.flush()

        while True:
            try:

                line = sys.stdin.readline()
                if not line:

                    sys.stderr.write("EOF received, shutting down\n")
                    sys.stderr.flush()
                    break

                line = line.strip()
                if not line:
                    continue


                try:
                    request = json.loads(line)
                except json.JSONDecodeError as e:
                    response = {"success": False, "error": f"Invalid JSON: {str(e)}"}
                    self._send_response(response)
                    continue


                response = self.handle_request(request)


                self._send_response(response)

            except KeyboardInterrupt:
                sys.stderr.write("Interrupted\n")
                sys.stderr.flush()
                break
            except Exception as e:
                sys.stderr.write(f"Error: {str(e)}\n")
                sys.stderr.flush()
                response = {"success": False, "error": str(e)}
                self._send_response(response)

    def _send_response(self, response: dict):

        try:
            json_str = json.dumps(response, ensure_ascii=False)
            sys.stdout.write(json_str + "\n")
            sys.stdout.flush()
        except Exception as e:
            sys.stderr.write(f"Failed to send response: {str(e)}\n")
            sys.stderr.flush()


def main():


    from dotenv import load_dotenv
    load_dotenv()

    server = IPCServer()
    server.run()


if __name__ == "__main__":
    main()