export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string;
          email: string;
          university: string;
          major: string;
          year_of_study: string;
          bio: string;
          avatar_url: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name: string;
          email: string;
          university?: string;
          major?: string;
          year_of_study?: string;
          bio?: string;
          avatar_url?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string;
          email?: string;
          university?: string;
          major?: string;
          year_of_study?: string;
          bio?: string;
          avatar_url?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      skills: {
        Row: {
          id: string;
          user_id: string;
          skill_name: string;
          category: string;
          proficiency_level: string;
          description: string;
          can_teach: boolean;
          want_to_learn: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          skill_name: string;
          category: string;
          proficiency_level: string;
          description?: string;
          can_teach?: boolean;
          want_to_learn?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          skill_name?: string;
          category?: string;
          proficiency_level?: string;
          description?: string;
          can_teach?: boolean;
          want_to_learn?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      exchange_requests: {
        Row: {
          id: string;
          sender_id: string;
          receiver_id: string;
          sender_skill_id: string | null;
          receiver_skill_id: string | null;
          message: string;
          status: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          sender_id: string;
          receiver_id: string;
          sender_skill_id?: string | null;
          receiver_skill_id?: string | null;
          message?: string;
          status?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          sender_id?: string;
          receiver_id?: string;
          sender_skill_id?: string | null;
          receiver_skill_id?: string | null;
          message?: string;
          status?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
}

export type Profile = Database['public']['Tables']['profiles']['Row'];
export type Skill = Database['public']['Tables']['skills']['Row'];
export type ExchangeRequest = Database['public']['Tables']['exchange_requests']['Row'];

export interface SkillWithProfile extends Skill {
  profiles: Profile;
}

export interface ExchangeRequestWithDetails extends ExchangeRequest {
  sender: Profile;
  receiver: Profile;
  sender_skill: Skill | null;
  receiver_skill: Skill | null;
}
