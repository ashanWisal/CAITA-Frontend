// api/chatApi.ts
import BaseApi from "@api/baseApi";

// Response interfaces
export interface ChatResponse {
  _id: string;
  clientId: string;
  name: string;
  description: string;
  lastActivityAt: string;
  createdAt: string;
  updatedAt: string;
  messageCount: number;
  isActive?: boolean;
  isDeleted?: boolean;
}

export interface MessageResponse {
  _id: string;
  chatId: string;
  clientId: string;
  role: "user" | "assistant" | "system";
  content: string;
  createdAt: string;
  updatedAt: string;
  metadata?: Record<string, any>;
}

export interface PaginatedResponse<T> {
  totalPages: number;
  items: T[];
  meta: {
    totalItems: number;
    itemCount: number;
    itemsPerPage: number;
    totalPages: number;
    currentPage: number;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

// Request DTOs
export interface CreateChatDto {
  name?: string;
  description?: string;
  initialMessage: string;
}

export interface SendMessageDto {
  chatId: string;
  content: string;
}

export interface GetChatsQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  startDate?: string;
  endDate?: string;
  isActive?: boolean;
}

export default class ChatApi extends BaseApi {
  private baseUrl: string = "chat/";

  /**
   * Create a new chat with initial message
   */
  async createChat(dto: CreateChatDto): Promise<
    ApiResponse<{
      chat: ChatResponse;
      messages: MessageResponse[];
    }>
  > {
    try {
      const { data } = await this.post(`${this.baseUrl}`, dto);
      return data;
    } catch (error) {
      console.error("Error creating chat:", error);
      throw error;
    }
  }

  /**
   * Get all chats for the current user
   */
  async getChats(
    params?: GetChatsQueryParams
  ): Promise<ApiResponse<PaginatedResponse<ChatResponse>>> {
    try {
      const { data } = await this.get(`${this.baseUrl}`, {
        params: {
          page: params?.page || 1,
          limit: params?.limit || 20,
          search: params?.search,
          startDate: params?.startDate,
          endDate: params?.endDate,
          isActive: params?.isActive,
        },
      });
      return data;
    } catch (error) {
      console.error("Error fetching chats:", error);
      throw error;
    }
  }

  /**
   * Get messages for a specific chat
   */
  async getChatMessages(
    chatId: string,
    page: number = 1,
    limit: number = 20
  ): Promise<ApiResponse<any>> {
    try {
      // Make sure chatId is properly passed as a URL parameter, not as a query parameter
      const { data } = await this.get(`${this.baseUrl}${chatId}/messages`, {
        params: {
          page,
          limit,
        },
      });
      return data;
    } catch (error) {
      console.error("Error fetching chat messages:", error);
      // Return empty results instead of throwing to avoid breaking UI
      return {
        success: false,
        message: "Failed to fetch messages",
        data: {
          items: [],
          page: page,
          limit: limit,
          total: 0,
          totalPages: 0,
        },
      };
    }
  }

  /**
   * Send a message in a chat
   */
  async sendMessage(dto: SendMessageDto): Promise<
    ApiResponse<{
      userMessage: MessageResponse;
      assistantMessage: MessageResponse;
    }>
  > {
    try {
      const { data } = await this.post(`${this.baseUrl}send-message`, dto);
      return data;
    } catch (error) {
      console.error("Error sending message:", error);
      throw error;
    }
  }

  /**
   * Generate a title for a chat based on conversation content
   */
  async generateChatTitle(
    chatId: string,
    conversationText: string
  ): Promise<ApiResponse<ChatResponse>> {
    try {
      const { data } = await this.post(
        `${this.baseUrl}${chatId}/generate-title`,
        {
          conversationText,
        }
      );
      return data;
    } catch (error) {
      console.error("Error generating chat title:", error);
      return {
        success: false,
        message: "Failed to generate chat title",
        data: null as any,
      };
    }
  }

  /**
   * Get a specific chat by ID
   */
  async getChatById(chatId: string): Promise<ApiResponse<ChatResponse>> {
    try {
      const { data } = await this.get(`${this.baseUrl}${chatId}`);
      return data;
    } catch (error) {
      console.error("Error fetching chat details:", error);
      throw error;
    }
  }

  /**
   * Update chat details (name/description)
   */
  async updateChat(
    chatId: string,
    name?: string,
    description?: string
  ): Promise<ApiResponse<ChatResponse>> {
    try {
      const payload: { name?: string; description?: string } = {};
      if (name) payload.name = name;
      if (description) payload.description = description;

      const { data } = await this.put(`${this.baseUrl}${chatId}`, payload);
      return data;
    } catch (error) {
      console.error("Error updating chat:", error);
      throw error;
    }
  }

  /**
   * Delete chats (can delete multiple at once)
   */
  async deleteChats(chatIds: string[]): Promise<ApiResponse<void>> {
    try {
      const { data } = await this.delete(`${this.baseUrl}`, { chatIds });
      return data;
    } catch (error) {
      console.error("Error deleting chats:", error);
      throw error;
    }
  }
}
