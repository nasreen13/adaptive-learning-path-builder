export interface ComponentItem {
  id: string;
  title: string;
  shortDescription: string;
  type: "unit" | "assessment";
  approximateDurationMinutes: number;
  metadata?: {
    assessment?: {
      maxScore: number;
      passingScore: number;
    };
    unit?: {
      recommendedMinutes: number;
    };
  };
}