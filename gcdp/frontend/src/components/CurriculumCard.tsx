interface CurriculumCardProps {
  curriculum: {
    id: string;
    title: string;
    slug: string;
    description?: string;
    level?: string;
    category_name?: string;
    view_count?: number;
    created_at: string;
    is_featured?: boolean;
  };
}

export default function CurriculumCard({ curriculum }: CurriculumCardProps) {
  const getCategoryColor = (category?: string) => {
    if (!category) return 'bg-neutral-100 text-neutral-700';
    const cat = category.toLowerCase();
    if (cat.includes('national')) return 'bg-blue-100 text-blue-700';
    if (cat.includes('higher')) return 'bg-purple-100 text-purple-700';
    if (cat.includes('technical')) return 'bg-orange-100 text-orange-700';
    if (cat.includes('arabic')) return 'bg-green-100 text-green-700';
    if (cat.includes('professional')) return 'bg-yellow-100 text-yellow-700';
    return 'bg-neutral-100 text-neutral-700';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <article className="card hover:shadow-lg transition-all duration-200 group cursor-pointer">
      <a href={`/curriculum/${curriculum.slug}`}>
        <div className="flex items-start justify-between mb-3">
          <span className={`text-xs font-semibold px-2 py-1 rounded-full ${getCategoryColor(curriculum.category_name)}`}>
            {curriculum.category_name || 'General'}
          </span>
          {curriculum.is_featured && (
            <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full font-medium">
              Featured
            </span>
          )}
        </div>

        <h3 className="font-heading text-lg font-bold text-neutral-900 mb-2 group-hover:text-primary-600 transition-colors line-clamp-2">
          {curriculum.title}
        </h3>

        {curriculum.description && (
          <p className="text-sm text-neutral-600 mb-4 line-clamp-2">
            {curriculum.description}
          </p>
        )}

        {curriculum.level && (
          <p className="text-sm text-neutral-500 mb-3">
            Level: {curriculum.level}
          </p>
        )}

        <div className="flex items-center justify-between text-xs text-neutral-500 pt-3 border-t border-neutral-100">
          <span>Updated {formatDate(curriculum.created_at)}</span>
          <div className="flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            <span>{curriculum.view_count || 0}</span>
          </div>
        </div>
      </a>
    </article>
  );
}
