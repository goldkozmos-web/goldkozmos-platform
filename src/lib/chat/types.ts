export type ChatMessage = { id: string; sender: "visitor" | "admin"; body: string; created_at: string; read_at: string | null };
export type ChatThread = { id: string; name: string; updated_at: string; unread: number; is_important?: boolean; last_message?: string; last_sender?: ChatMessage["sender"]; last_message_at?: string };

