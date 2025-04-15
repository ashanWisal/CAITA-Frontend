export interface Chat {
    _id: string;
    name: string;
    description?: string;
    lastActivityAt: string;
    createdAt: string;
    messageCount: number;
    clientId?: string;
  }
  
  export interface Message {
    text: string;
    sender: "user" | "bot";
    timestamp: Date;
    isTyping?: boolean;
    fullText?: string;
    isWaiting?: boolean;
  }
  
  export interface ChatGroup {
    date: string;
    messages: {
      id: string;
      title: string;
      highlighted: boolean;
    }[];
  }
  
  export interface UserState {
    user_store?: {
      user_info?: {
        tokens?: {
          access?: {
            token?: string;
          };
        };
      };
    };
  }