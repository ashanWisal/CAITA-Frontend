import BaseApi from "@api/baseApi";
import { ReactNode } from "react";

export enum MoodLevel {
    AWFUL = 0,
    POOR = 1,
    OKAY = 2,
    GOOD = 3,
    GREAT = 4,
}

export interface CreateMoodDto {
    level: MoodLevel;
    journalEntry?: string;
    recordDate?: Date;
}

export interface MoodHistoryItem {
    startDate: any;
    endDate: any;
    hasMood: any;
    moodColor: any;
    message: ReactNode;
    id: string;
    clientId: string;
    level: MoodLevel;
    journalEntry?: string;
    recordDate: string;
    createdAt: string;
}

export interface MoodHistoryResponse {
    items: MoodHistoryItem[];
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
}

export interface WeeklyMoodStats {
    day: string;
    usage: number;
}

export interface WeeklyMoodStatsResponse {
    weeklyStats: WeeklyMoodStats[];
    streak: number;
}

export class MoodApi extends BaseApi {
    private baseUrl: string = "mood";

    /**
     * Records the user's mood for today
     */
    async recordMood(moodData: CreateMoodDto) {
        try {
            const { data } = await this.post(this.baseUrl, moodData);
            return data;
        } catch (error) {
            console.error("Error recording mood:", error);
            throw error;
        }
    }

    /**
     * Gets the user's mood history with optional date filtering
     */
    async getMoodHistory(startDate?: Date, endDate?: Date, limit: number = 30, page: number = 1) {
        const queryParams = new URLSearchParams();

        if (startDate) {
            queryParams.append('startDate', startDate.toISOString());
        }

        if (endDate) {
            queryParams.append('endDate', endDate.toISOString());
        }

        if (limit) {
            queryParams.append('limit', limit.toString());
        }

        if (page) {
            queryParams.append('page', page.toString());
        }

        try {
            const { data } = await this.get(`${this.baseUrl}/history?${queryParams}`);
            return data;
        } catch (error) {
            console.error("Error fetching mood history:", error);
            throw error;
        }
    }

    /**
     * Gets today's mood entry if it exists
     */
    async getTodaysMood() {
        try {
            const { data } = await this.get(`${this.baseUrl}/today`);
            return data;
        } catch (error) {
            console.error("Error fetching today's mood:", error);
            throw error;
        }
    }

    /**
     * Gets weekly mood stats for dashboard display
     */
    async getWeeklyMoodStats() {
        try {
            const { data } = await this.get(`${this.baseUrl}/weekly-stats`);
            return data;
        } catch (error) {
            console.error("Error fetching weekly mood stats:", error);
            throw error;
        }
    }

    /**
     * (Clinical only) Gets weekly mood stats for a specific client
     */
    async getClientWeeklyMoodStats(clientId: string) {
        try {
            const { data } = await this.get(`${this.baseUrl}/client/${clientId}/weekly-stats`);
            return data;
        } catch (error) {
            console.error("Error fetching client weekly mood stats:", error);
            throw error;
        }
    }

    /**
     * (Clinical only) Gets mood history for a specific client
     */
    async getClientMoodHistory(clientId: string, startDate?: Date, endDate?: Date, limit: number = 30, page: number = 1) {
        const queryParams = new URLSearchParams();

        if (startDate) {
            queryParams.append('startDate', startDate.toISOString());
        }

        if (endDate) {
            queryParams.append('endDate', endDate.toISOString());
        }

        if (limit) {
            queryParams.append('limit', limit.toString());
        }

        if (page) {
            queryParams.append('page', page.toString());
        }

        try {
            const { data } = await this.get(`${this.baseUrl}/client/${clientId}/history?${queryParams}`);
            return data;
        } catch (error) {
            console.error("Error fetching client mood history:", error);
            throw error;
        }
    }

    /**
     * (Clinical only) Gets today's mood entry for a specific client if it exists
     */
    async getClientTodaysMood(clientId: string) {
        try {
            const { data } = await this.get(`${this.baseUrl}/client/${clientId}/today`);
            return data;
        } catch (error) {
            console.error("Error fetching client's today's mood:", error);
            throw error;
        }
    }
}

// Export as a singleton instance
export const moodApi = new MoodApi();