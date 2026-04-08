import { useState, useMemo, useEffect } from "react";
import { Search, X, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Course } from "@/data/trainingData";

interface SearchFilterProps {
  courses: Course[];
  onFilterChange: (filteredCourses: Course[]) => void;
  placeholder?: string;
}

const SearchFilter = ({ courses, onFilterChange, placeholder = "Search training programs..." }: SearchFilterProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedLevel, setSelectedLevel] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("relevance");
  const [showFilters, setShowFilters] = useState(false);

  // Get unique categories and levels
  const categories = useMemo(() => {
    const uniqueCategories = Array.from(new Set(courses.map(c => c.category)));
    return uniqueCategories.sort();
  }, [courses]);

  const levels = useMemo(() => {
    const uniqueLevels = Array.from(new Set(courses.map(c => c.level)));
    return uniqueLevels.sort();
  }, [courses]);

  // Filter and sort courses
  const filteredCourses = useMemo(() => {
    let filtered = [...courses];

    // Search filter - case-insensitive partial word matching
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      
      filtered = filtered.filter(course => {
        // Convert all searchable fields to lowercase for comparison
        const title = course.title.toLowerCase();
        const description = course.description.toLowerCase();
        const instructor = course.instructor.toLowerCase();
        const category = course.category.toLowerCase();
        const level = course.level.toLowerCase();
        
        // Check if query matches in title (most important)
        if (title.includes(query)) return true;
        
        // Check description
        if (description.includes(query)) return true;
        
        // Check instructor
        if (instructor.includes(query)) return true;
        
        // Check category
        if (category.includes(query)) return true;
        
        // Check level
        if (level.includes(query)) return true;
        
        // Check objectives
        if (course.objectives.some(obj => obj.toLowerCase().includes(query))) return true;
        
        // Check requirements
        if (course.requirements.some(req => req.toLowerCase().includes(query))) return true;
        
        // Check curriculum modules and topics
        if (course.curriculum.some(module => {
          const moduleName = module.module.toLowerCase();
          if (moduleName.includes(query)) return true;
          return module.topics.some(topic => topic.toLowerCase().includes(query));
        })) return true;
        
        return false;
      });
    }

    // Category filter
    if (selectedCategory !== "all") {
      filtered = filtered.filter(course => course.category === selectedCategory);
    }

    // Level filter
    if (selectedLevel !== "all") {
      filtered = filtered.filter(course => course.level === selectedLevel);
    }

    // Sort
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "students":
        filtered.sort((a, b) => b.students - a.students);
        break;
      case "title":
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
      default: // relevance
        // When searching, prioritize title matches, then description matches
        if (searchQuery.trim()) {
          const query = searchQuery.toLowerCase().trim();
          filtered.sort((a, b) => {
            const aTitle = a.title.toLowerCase();
            const bTitle = b.title.toLowerCase();
            const aDesc = a.description.toLowerCase();
            const bDesc = b.description.toLowerCase();
            
            // Prioritize title matches
            const aTitleMatch = aTitle.includes(query);
            const bTitleMatch = bTitle.includes(query);
            if (aTitleMatch && !bTitleMatch) return -1;
            if (!aTitleMatch && bTitleMatch) return 1;
            
            // If both or neither match in title, check if title starts with query
            const aTitleStarts = aTitle.startsWith(query);
            const bTitleStarts = bTitle.startsWith(query);
            if (aTitleStarts && !bTitleStarts) return -1;
            if (!aTitleStarts && bTitleStarts) return 1;
            
            // Then prioritize description matches
            const aDescMatch = aDesc.includes(query);
            const bDescMatch = bDesc.includes(query);
            if (aDescMatch && !bDescMatch) return -1;
            if (!aDescMatch && bDescMatch) return 1;
            
            // Finally sort by rating
            return b.rating - a.rating;
          });
        }
        break;
    }

    return filtered;
  }, [courses, searchQuery, selectedCategory, selectedLevel, sortBy]);

  // Update parent component when filters change
  useEffect(() => {
    onFilterChange(filteredCourses);
  }, [filteredCourses, onFilterChange]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedLevel("all");
    setSortBy("relevance");
  };

  const hasActiveFilters = searchQuery || selectedCategory !== "all" || selectedLevel !== "all" || sortBy !== "relevance";

  return (
    <div className="w-full space-y-4">
      {/* Main Search Bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
        <Input
          type="text"
          placeholder={placeholder}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-12 pr-12 h-14 text-base bg-card border-2 focus:border-primary transition-colors"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery("")}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Clear search"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Filter Toggle Button (Mobile) */}
      <div className="flex items-center justify-between gap-4 md:hidden">
        <Button
          variant="outline"
          onClick={() => setShowFilters(!showFilters)}
          className="flex-1"
        >
          <SlidersHorizontal className="w-4 h-4 mr-2" />
          Filters
          {hasActiveFilters && (
            <span className="ml-2 bg-primary text-primary-foreground rounded-full w-5 h-5 flex items-center justify-center text-xs">
              {[searchQuery, selectedCategory !== "all", selectedLevel !== "all", sortBy !== "relevance"].filter(Boolean).length}
            </span>
          )}
        </Button>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="text-muted-foreground hover:text-foreground"
          >
            Clear
          </Button>
        )}
      </div>

      {/* Filters Section */}
      <div className={`${showFilters ? "block" : "hidden"} md:block space-y-4`}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Category Filter */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Category</label>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Level Filter */}
          {/* <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Level</label>
            <Select value={selectedLevel} onValueChange={setSelectedLevel}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="All Levels" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Levels</SelectItem>
                {levels.map((level) => (
                  <SelectItem key={level} value={level}>
                    {level}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div> */}

          {/* Sort Filter */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Sort By</label>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="relevance">Relevance</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="students">Most Popular</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="title">Title: A to Z</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Active Filters & Clear Button (Desktop) */}
        {hasActiveFilters && (
          <div className="hidden md:flex items-center justify-between pt-2 border-t border-border">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm text-muted-foreground">Active filters:</span>
              {searchQuery && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                  Search: "{searchQuery}"
                  <button
                    onClick={() => setSearchQuery("")}
                    className="hover:bg-primary/20 rounded-full p-0.5"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {selectedCategory !== "all" && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                  {selectedCategory}
                  <button
                    onClick={() => setSelectedCategory("all")}
                    className="hover:bg-primary/20 rounded-full p-0.5"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {selectedLevel !== "all" && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                  {selectedLevel}
                  <button
                    onClick={() => setSelectedLevel("all")}
                    className="hover:bg-primary/20 rounded-full p-0.5"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
            </div>
            <Button
              variant="default"
              size="sm"
              onClick={clearFilters}
              className="bg-primary text-primary-foreground hover:text-foreground"
            >
              Clear All
            </Button>
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="text-sm text-muted-foreground">
        {filteredCourses.length === courses.length ? (
          <span>Showing all {courses.length} training programs</span>
        ) : (
          <span>
            Showing {filteredCourses.length} of {courses.length} training programs
          </span>
        )}
      </div>
    </div>
  );
};

export default SearchFilter;

