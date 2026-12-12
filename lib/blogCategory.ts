export function getCategoryForPost(title: string): string {
  const t = title.toLowerCase();
  if (t.includes('canada')) return "Canada";
  if (t.includes('uk ') || t.includes('united kingdom')) return "UK";
  if (t.includes('usa ') || t.includes('united states') || t.includes('f1 visa')) return "USA";
  if (t.includes('australia')) return "Australia";
  if (t.includes('europe') || t.includes('portugal') || t.includes('ireland') || t.includes('italy') || t.includes('germany') || t.includes('france') || t.includes('schengen') || t.includes('austria') || t.includes('poland')) return "Europe";
  if (t.includes('student') || t.includes('study')) return "Student Visa";
  return "General";
}
