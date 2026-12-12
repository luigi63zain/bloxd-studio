export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      coin_events: {
        Row: {
          action: string
          actor: string
          amount: number
          created_at: string
          id: string
          recipient: string
          source_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor: string
          amount: number
          created_at?: string
          id?: string
          recipient: string
          source_id?: string | null
        }
        Update: {
          action?: string
          actor?: string
          amount?: number
          created_at?: string
          id?: string
          recipient?: string
          source_id?: string | null
        }
        Relationships: []
      }
      featured_games: {
        Row: {
          created_at: string
          description: string
          id: string
          image_url: string
          link: string
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          id?: string
          image_url?: string
          link: string
          title: string
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          image_url?: string
          link?: string
          title?: string
        }
        Relationships: []
      }
      follows: {
        Row: {
          created_at: string
          follower: string
          following: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          follower: string
          following: string
        }
        Update: {
          created_at?: string
          follower?: string
          following?: string
        }
        Relationships: [
          {
            foreignKeyName: "follows_follower_fkey"
            columns: ["follower"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "follows_following_fkey"
            columns: ["following"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      forge_posts: {
        Row: {
          author: string
          author_is_owner: boolean
          author_rank: string
          code: string
          created_at: string
          data: NonNullable<Json>
          description: string
          file_name: string | null
          file_path: string | null
          id: string
          kind: string
          title: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string
          author_is_owner?: boolean
          author_rank?: string
          code?: string
          created_at?: string
          data: NonNullable<Json>
          description?: string
          file_name?: string | null
          file_path?: string | null
          id?: string
          kind: string
          title: string
          user_id?: string | null
        }
        Update: {
          author?: string
          author_is_owner?: boolean
          author_rank?: string
          code?: string
          created_at?: string
          data?: NonNullable<Json>
          description?: string
          file_name?: string | null
          file_path?: string | null
          id?: string
          kind?: string
          title?: string
          user_id?: string | null
        }
        Relationships: []
      }
      friendships: {
        Row: {
          addressee: string
          created_at: string
          id: string
          requester: string
          status: string
        }
        ComputedFields: never
        Insert: {
          addressee: string
          created_at?: string
          id?: string
          requester: string
          status?: string
        }
        Update: {
          addressee?: string
          created_at?: string
          id?: string
          requester?: string
          status?: string
        }
        Relationships: []
      }
      hub_posts: {
        Row: {
          author: string
          author_is_owner: boolean
          author_rank: string
          body: string
          created_at: string
          id: string
          media_path: string | null
          media_type: string | null
          sticker: Json | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          author?: string
          author_is_owner?: boolean
          author_rank?: string
          body: string
          created_at?: string
          id?: string
          media_path?: string | null
          media_type?: string | null
          sticker?: Json | null
          user_id?: string
        }
        Update: {
          author?: string
          author_is_owner?: boolean
          author_rank?: string
          body?: string
          created_at?: string
          id?: string
          media_path?: string | null
          media_type?: string | null
          sticker?: Json | null
          user_id?: string
        }
        Relationships: []
      }
      messages: {
        Row: {
          body: string
          created_at: string
          id: string
          kind: string
          recipient: string | null
          sender: string
          sender_is_owner: boolean
          sender_name: string
          sender_rank: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: string
          kind?: string
          recipient?: string | null
          sender: string
          sender_is_owner?: boolean
          sender_name?: string
          sender_rank?: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          kind?: string
          recipient?: string | null
          sender?: string
          sender_is_owner?: boolean
          sender_name?: string
          sender_rank?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          actor: string
          created_at: string
          id: string
          kind: string
          post_id: string | null
          read_at: string | null
          recipient: string
          source_id: string
        }
        ComputedFields: never
        Insert: {
          actor: string
          created_at?: string
          id?: string
          kind: string
          post_id?: string | null
          read_at?: string | null
          recipient: string
          source_id: string
        }
        Update: {
          actor?: string
          created_at?: string
          id?: string
          kind?: string
          post_id?: string | null
          read_at?: string | null
          recipient?: string
          source_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_actor_fkey"
            columns: ["actor"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "notifications_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "hub_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_recipient_fkey"
            columns: ["recipient"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      post_comments: {
        Row: {
          author: string
          author_rank: string
          body: string
          created_at: string
          id: string
          post_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          author?: string
          author_rank?: string
          body: string
          created_at?: string
          id?: string
          post_id: string
          user_id?: string
        }
        Update: {
          author?: string
          author_rank?: string
          body?: string
          created_at?: string
          id?: string
          post_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "post_comments_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "hub_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      post_reactions: {
        Row: {
          created_at: string
          emoji: string
          id: string
          post_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          emoji: string
          id?: string
          post_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          emoji?: string
          id?: string
          post_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "post_reactions_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "hub_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          user_id: string
          username: string
          username_changed_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          user_id: string
          username: string
          username_changed_at?: string | null
        }
        Update: {
          created_at?: string
          user_id?: string
          username?: string
          username_changed_at?: string | null
        }
        Relationships: []
      }
      purchases: {
        Row: {
          created_at: string
          id: string
          item: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          item: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          item?: string
          user_id?: string
        }
        Relationships: []
      }
      reactions: {
        Row: {
          created_at: string
          emoji: string
          id: string
          message_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          emoji: string
          id?: string
          message_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          emoji?: string
          id?: string
          message_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reactions_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "messages"
            referencedColumns: ["id"]
          },
        ]
      }
      stickers: {
        Row: {
          created_at: string
          id: string
          name: string
          pixels: NonNullable<Json>
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          pixels: NonNullable<Json>
          user_id?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          pixels?: NonNullable<Json>
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      wallets: {
        Row: {
          badge: string
          coins: number
          last_seen: string | null
          name_color: string
          streak: number
          streak_day: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          badge?: string
          coins?: number
          last_seen?: string | null
          name_color?: string
          streak?: number
          streak_day?: string | null
          user_id: string
        }
        Update: {
          badge?: string
          coins?: number
          last_seen?: string | null
          name_color?: string
          streak?: number
          streak_day?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wallets_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      are_friends: { Args: { _a: string; _b: string }; Returns: boolean }
      buy_item: { Args: { _item: string }; Returns: number }
      clean_text: { Args: { _t: string }; Returns: string }
      equip_item: { Args: { _item: string; _kind: string }; Returns: undefined }
      gift_coins: {
        Args: { _amount: number; _username: string }
        Returns: number
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      heartbeat: {
        Args: Record<PropertyKey, never>
        Returns: {
          badge: string
          coins: number
          last_seen: string | null
          name_color: string
          streak: number
          streak_day: string | null
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "wallets"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      make_username: { Args: { _email: string; _uid: string }; Returns: string }
      online_players: {
        Args: Record<PropertyKey, never>
        Returns: {
          badge: string
          name_color: string
          rank: string
          streak: number
          user_id: string
          username: string
        }[]
      }
      public_looks: {
        Args: { _ids: string[] }
        Returns: {
          badge: string
          last_seen: string
          name_color: string
          streak: number
          user_id: string
        }[]
      }
      rank_of: { Args: { _u: string }; Returns: string }
      record_forge_action: {
        Args: { _action: string; _post: string }
        Returns: boolean
      }
      shop_price: { Args: { _item: string }; Returns: number }
    }
    Enums: {
      app_role: "owner" | "admin" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["owner", "admin", "user"],
    },
  },
} as const
