import type { InstagramPost, AnalysisFilters } from "@shared/schema";

export function applyFilters(posts: InstagramPost[], filters: AnalysisFilters): InstagramPost[] {
  if (!filters) return posts;
  
  let filtered = [...posts];
  
  // Filter by date range
  if (filters.dateRange && filters.dateRange !== "all") {
    const now = new Date();
    let cutoffDate: Date;
    
    switch (filters.dateRange) {
      case "week":
        cutoffDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case "month":
        cutoffDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        break;
      case "3months":
        cutoffDate = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
        break;
      default:
        cutoffDate = new Date(0);
    }
    
    filtered = filtered.filter(post => {
      if (!post.timestamp) return true;
      const postDate = new Date(post.timestamp);
      return postDate >= cutoffDate;
    });
  }
  
  // Filter by minimum engagement
  if (filters.minEngagement && filters.minEngagement > 0) {
    filtered = filtered.filter(post => {
      return (post.likes || 0) >= filters.minEngagement;
    });
  }
  
  return filtered;
}
