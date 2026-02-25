interface FollowUpChipsProps {
  suggestions: string[];
  onSelect: (suggestion: string) => void;
}

export function FollowUpChips({ suggestions, onSelect }: FollowUpChipsProps) {
  if (suggestions.length === 0) return null;

  return (
    <div className="followup-container">
      <p className="followup-label">You might also ask:</p>
      <div className="followup-chips">
        {suggestions.map((suggestion, index) => (
          <button
            key={index}
            className="followup-chip"
            onClick={() => onSelect(suggestion)}
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
}
