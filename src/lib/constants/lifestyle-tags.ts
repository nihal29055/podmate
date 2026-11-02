export interface LifestyleTag {
  id: string;
  category: "diet" | "smoking" | "sleep" | "pets" | "work" | "guests";
  label: string;
  icon: string;
}

export const LIFESTYLE_TAGS: LifestyleTag[] = [
  { id: "veg", category: "diet", label: "Vegetarian Only", icon: "🥗" },
  { id: "non-veg-ok", category: "diet", label: "Non-Veg Friendly", icon: "🍗" },
  { id: "non-smoker", category: "smoking", label: "Strictly Non-Smoker", icon: "🚭" },
  { id: "balcony-smoker", category: "smoking", label: "Balcony Smoker OK", icon: "🚬" },
  { id: "early-bird", category: "sleep", label: "Early Bird (10pm-6am)", icon: "🌅" },
  { id: "night-owl", category: "sleep", label: "Night Owl (Late hours)", icon: "🌙" },
  { id: "pet-friendly", category: "pets", label: "Pet Friendly", icon: "🐾" },
  { id: "no-pets", category: "pets", label: "No Pets Allowed", icon: "🚫" },
  { id: "wfh-hybrid", category: "work", label: "Hybrid / WFH", icon: "💻" },
  { id: "office-daily", category: "work", label: "Daily Office Commute", icon: "🏢" },
  { id: "chill-weekends", category: "guests", label: "Chill Social Flat", icon: "🎉" },
  { id: "quiet-flat", category: "guests", label: "Quiet & Studious", icon: "📚" },
];

