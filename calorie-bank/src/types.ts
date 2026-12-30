export type MealType="Breakfast"|"Lunch"|"Dinner"|"Snack";
export interface Meal{id:string;user_id:string;name:string;calories:number;meal_type:MealType;logged_at:string}
export interface Profile{user_id:string;daily_calorie_goal:number;display_name:string|null}
