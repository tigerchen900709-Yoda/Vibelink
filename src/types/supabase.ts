export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          username: string
          display_name: string
          avatar_url: string | null
          bio: string | null
          interests: string[]
          vibe_score: number
          is_private: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          username: string
          display_name: string
          avatar_url?: string | null
          bio?: string | null
          interests?: string[]
          vibe_score?: number
          is_private?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          username?: string
          display_name?: string
          avatar_url?: string | null
          bio?: string | null
          interests?: string[]
          vibe_score?: number
          is_private?: boolean
          updated_at?: string
        }
      }
      vibe_tokens: {
        Row: {
          id: string
          user_id: string
          token: string
          public_key: string
          expires_at: string
          is_one_time: boolean
          used: boolean
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          token: string
          public_key: string
          expires_at: string
          is_one_time?: boolean
          used?: boolean
          created_at?: string
        }
        Update: {
          used?: boolean
        }
      }
      connections: {
        Row: {
          id: string
          from_user_id: string
          to_user_id: string
          status: 'pending' | 'accepted' | 'blocked'
          shared_interests: string[]
          vibe_score: number
          connected_at: string
        }
        Insert: {
          id?: string
          from_user_id: string
          to_user_id: string
          status?: 'pending' | 'accepted' | 'blocked'
          shared_interests?: string[]
          vibe_score?: number
          connected_at?: string
        }
        Update: {
          status?: 'pending' | 'accepted' | 'blocked'
        }
      }
    }
  }
}
