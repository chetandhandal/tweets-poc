import { useState } from 'react';
import { Button } from '@/shared/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/shared/components/ui/collapsible';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Settings, Filter, Plus } from 'lucide-react';
import { SearchFilter } from './filters/SearchFilter';
import { KeywordsFilter } from './filters/KeywordsFilter';
import { CompanyFilter } from './filters/CompanyFilter';
import { DateRangeFilter } from './filters/DateRangeFilter';
import { EngagementFilter } from './filters/EngagementFilter';
import { SentimentFilter } from './filters/SentimentFilter';
import { SectorsFilter } from './filters/SectorsFilter';
import { ActiveFilters } from './filters/ActiveFilters';
import { SAVED_FILTERS } from '../types/filters';
import type { FilterState, SavedFilter } from '../types/filters';

interface SmartFiltersProps {
  filters: FilterState;
  isAdvancedOpen: boolean;
  savedFilters: SavedFilter[];
  activeFilters: Array<{ key: keyof FilterState; label: string; value: string }>;
  updateFilter: (key: keyof FilterState, value: string | number | null) => void;
  resetFilters: () => void;
  toggleAdvanced: () => void;
  applyFilters: () => void;
  saveCurrentFilters: (name: string) => void;
  loadSavedFilter: (savedFilter: SavedFilter) => void;
  removeFilter: (key: keyof FilterState) => void;
}

export const SmartFilters = ({
  filters,
  isAdvancedOpen,
  savedFilters,
  activeFilters,
  updateFilter,
  resetFilters,
  toggleAdvanced,
  applyFilters,
  saveCurrentFilters,
  loadSavedFilter,
  removeFilter,
}: SmartFiltersProps) => {

  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [saveFilterName, setSaveFilterName] = useState('');

  const handleSaveFilter = () => {
    if (saveFilterName.trim()) {
      saveCurrentFilters(saveFilterName.trim());
      setSaveFilterName('');
      setShowSaveDialog(false);
    }
  };

  const allSavedFilters = [...savedFilters, ...SAVED_FILTERS];

  return (
    <div className="bg-card rounded-xl shadow-sm border border-border mb-6">
      <div className="p-6">
        {/* Header Section */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-medium">Smart Filters</h2>
          <div className="flex items-center space-x-2">
            <Collapsible open={isAdvancedOpen} onOpenChange={toggleAdvanced}>
              <CollapsibleTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors border p-1.5 rounded-md flex items-center space-x-1"
                >
                  <Settings className="w-4 h-4" />
                  <span>Advanced</span>
                </Button>
              </CollapsibleTrigger>
            </Collapsible>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-sm text-muted-foreground hover:text-foreground p-2 border transition-colors"
                >
                  Save Filter Set
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end">
                <div className="p-2 border-b border-border">
                  <div className="text-xs font-medium text-muted-foreground px-2 py-1">
                    Saved Filters
                  </div>
                  <div className="space-y-1 mt-1">
                    {allSavedFilters.map((savedFilter) => (
                      <DropdownMenuItem
                        key={savedFilter.id}
                        onClick={() => loadSavedFilter(savedFilter)}
                        className="flex items-center justify-between px-2 py-1.5 text-sm rounded hover:bg-accent cursor-pointer"
                      >
                        <span>{savedFilter.name}</span>
                        <span className="text-xs text-muted-foreground">
                          {savedFilter.createdAt.toLocaleDateString()}
                        </span>
                      </DropdownMenuItem>
                    ))}
                  </div>
                </div>
                <div className="p-2">
                  <DropdownMenuItem
                    onClick={() => setShowSaveDialog(true)}
                    className="flex items-center space-x-2 p-2 text-sm rounded hover:bg-accent cursor-pointer text-primary"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Save current filters</span>
                  </DropdownMenuItem>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Basic Filters Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 mb-4">
          <SearchFilter
            value={filters.search}
            onChange={(value) => updateFilter('search', value)}
          />
          <KeywordsFilter
            value={filters.keywords}
            onChange={(value) => updateFilter('keywords', value)}
          />
          <CompanyFilter
            value={filters.company}
            onChange={(value) => updateFilter('company', value)}
          />
          <DateRangeFilter
            value={filters.dateRange}
            onChange={(value) => updateFilter('dateRange', value)}
          />
          <div className="flex items-center mt-2">
            <Button
              onClick={applyFilters}
              className="w-full px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md text-sm font-medium hover:bg-indigo-700/90 transition-colors flex items-center justify-center space-x-2"
            >
              <Filter className="w-4 h-4" />
              <span>Apply</span>
            </Button>
          </div>
        </div>

        {/* Advanced Filters Section */}
        <Collapsible open={isAdvancedOpen} onOpenChange={toggleAdvanced}>
          <CollapsibleContent>
            <div className="border-t border-border pt-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <EngagementFilter
                  minValue={filters.engagementMin}
                  maxValue={filters.engagementMax}
                  onMinChange={(value) => updateFilter('engagementMin', value)}
                  onMaxChange={(value) => updateFilter('engagementMax', value)}
                />
                <SentimentFilter
                  value={filters.sentiment}
                  onChange={(value) => updateFilter('sentiment', value)}
                />
                <SectorsFilter
                  value={filters.sectors}
                  onChange={(value) => updateFilter('sectors', value)}
                />
                <div></div> {/* Empty column for layout */}
              </div>
            </div>
          </CollapsibleContent>
        </Collapsible>

        {/* Active Filters Display */}
        <ActiveFilters
          filters={activeFilters}
          onRemoveFilter={removeFilter}
          onClearAll={resetFilters}
        />
      </div>

      {/* Save Filter Dialog */}
      {showSaveDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-card p-6 rounded-lg shadow-lg w-96">
            <h3 className="text-lg font-medium mb-4">Save Filter Set</h3>
            <input
              type="text"
              placeholder="Enter filter name"
              value={saveFilterName}
              onChange={(e) => setSaveFilterName(e.target.value)}
              className="w-full px-3 py-2 border border-input rounded-md bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent mb-4"
              autoFocus
            />
            <div className="flex justify-end space-x-2">
              <Button
                variant="outline"
                onClick={() => setShowSaveDialog(false)}
              >
                Cancel
              </Button>
              <Button
                onClick={handleSaveFilter}
                disabled={!saveFilterName.trim()}
              >
                Save
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
