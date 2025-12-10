from dotenv import load_dotenv
import os
import sys

class AI_Agent:
    load_dotenv()

    def __init__(self, api_key=None, api_secret=None):
        self.api_key = api_key or os.environ.get("GEMINI_API_KEY")
        self.ai_type = "gemini"

        self.client = None # No AI client for minimalist template

        self.role = "簡化範例助手" # Simplified role

    def roles(self):
        """
        返回簡化助手角色資訊
        """
        return {
            "role": self.role,
            "description": "這是一個 Electron-Python IPC 範例的簡化助手，用於演示基本通信。",
            "supported_actions": [
                "echo_message",
                "get_info"
            ]
        }

    def process_query(self, query: str):
        """
        處理用戶查詢 (簡化版，僅回顯輸入)

        Args:
            query: 用戶查詢內容

        Returns:
            dict: 查詢結果
        """
        return {
            "success": True,
            "message": f"您好！這是簡化版助手。您說了: '{query}'",
            "received_query": query
        }