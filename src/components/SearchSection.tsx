import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ReactNode } from "react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

interface SearchSectionProps {
    title: string;
    description: string;
    searchQuery: string;
    onSearchChange: (value: string) => void;
    resultCount: number;
    totalCount: number;
    itemName?: string;
    children?: ReactNode;
    // Filter 1 (Category)
    categories?: string[];
    selectedCategory?: string;
    onCategoryChange?: (value: string) => void;
    // Filter 2 (Generic)
    secondFilterLabel?: string;
    secondFilterOptions?: string[];
    selectedSecondFilter?: string;
    onSecondFilterChange?: (value: string) => void;
}

const SearchSection = ({
    title,
    description,
    searchQuery,
    onSearchChange,
    resultCount,
    totalCount,
    itemName = "items",
    children,
    categories,
    selectedCategory,
    onCategoryChange,
    secondFilterLabel,
    secondFilterOptions,
    selectedSecondFilter,
    onSecondFilterChange
}: SearchSectionProps) => {
    return (
        <section className="py-24">
            <div className="container mx-auto px-4 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-4xl lg:text-5xl font-bold mb-4">{title}</h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        {description}
                    </p>
                </div>

                {/* Search and Filters */}
                <div className="max-w-4xl mx-auto mb-12 md:mb-20 space-y-4">
                    <div className="flex flex-col md:flex-row gap-4">
                        {/* Search Bar */}
                        <div className="relative flex-1 group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
                            <div className="relative">
                                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                                <Input
                                    type="text"
                                    placeholder={`Search ${itemName}...`}
                                    value={searchQuery}
                                    onChange={(e) => onSearchChange(e.target.value)}
                                    className="pl-12 pr-12 h-12 md:h-14 text-base bg-background border-2 border-input focus:border-primary focus-visible:ring-0 focus-visible:ring-offset-0 transition-colors shadow-sm"
                                />
                                {searchQuery && (
                                    <button
                                        onClick={() => onSearchChange("")}
                                        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                                        aria-label="Clear search"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Filter 1: Category */}
                        {categories && categories.length > 0 && (
                            <div className="w-full md:w-48 relative z-20">
                                <Select value={selectedCategory} onValueChange={onCategoryChange}>
                                    <SelectTrigger className="h-12 md:h-14 bg-background border-2 border-input focus:ring-0 focus:ring-offset-0">
                                        <SelectValue placeholder="Category" />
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
                        )}

                        {/* Filter 2: Generic */}
                        {secondFilterOptions && secondFilterOptions.length > 0 && (
                            <div className="w-full md:w-48 relative z-20">
                                <Select value={selectedSecondFilter} onValueChange={onSecondFilterChange}>
                                    <SelectTrigger className="h-12 md:h-14 bg-background border-2 border-input focus:ring-0 focus:ring-offset-0">
                                        <SelectValue placeholder={secondFilterLabel || "Filter"} />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All {secondFilterLabel}s</SelectItem>
                                        {secondFilterOptions.map((option) => (
                                            <SelectItem key={option} value={option}>
                                                {option}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        )}

                        {/* Clear Filters Button */}
                        {(searchQuery || (selectedCategory && selectedCategory !== "all") || (selectedSecondFilter && selectedSecondFilter !== "all")) && (
                            <button
                                onClick={() => {
                                    onSearchChange("");
                                    if (onCategoryChange) onCategoryChange("all");
                                    if (onSecondFilterChange) onSecondFilterChange("all");
                                }}
                                className="w-full md:w-auto px-6 h-12 md:h-14 bg-secondary/10 hover:bg-secondary/20 text-secondary-foreground border-2 border-secondary/20 hover:border-secondary/40 rounded-md transition-all duration-200 flex items-center justify-center gap-2 font-medium"
                            >
                                <X className="w-4 h-4" />
                                Clear Filters
                            </button>
                        )}
                    </div>

                    {/* Result Count */}
                    {(searchQuery || (selectedCategory && selectedCategory !== "all") || (selectedSecondFilter && selectedSecondFilter !== "all")) && (
                        <div className="text-sm text-muted-foreground text-center animate-fade-in">
                            {resultCount === totalCount ? (
                                <span>Showing all {totalCount} {itemName}</span>
                            ) : (
                                <span>
                                    Showing {resultCount} of {totalCount} {itemName}
                                </span>
                            )}
                        </div>
                    )}
                </div>

                {children}
            </div>
        </section>
    );
};

export default SearchSection;
