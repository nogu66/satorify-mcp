export type SatoriStructureType = 'A' | 'B' | 'C' | 'D' | 'E';

export interface SatoriGenerateRequest {
  structure_type: SatoriStructureType;
  target_audience: string;
  message_content: string;
  expected_action: string;
  news_content?: string; // 構文CとDで使用
}

export interface SatoriGenerateResponse {
  generated_text: string;
  structure_type: SatoriStructureType;
  character_count: number;
}