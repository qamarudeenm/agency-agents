import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { curriculumAPI, categoryAPI } from '../services/api';
import CurriculumCard from '../components/CurriculumCard';

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const { data: curriculaData, isLoading: curriculaLoading } = useQuery({
    queryKey: ['curricula', { category: selectedCategory, search: searchQuery }],
    queryFn: () => curriculumAPI.getAll({ category: selectedCategory || undefined, search: searchQuery || undefined }),
  });

  const { data: categoriesData, isLoading: categoriesLoading } = useQuery({
    queryKey: ['categories'],
    queryFn: () => categoryAPI.getAll(),
  });

  const curricula = curriculaData?.data?.data || [];
  const categories = categoriesData?.data?.data || [];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-700 to-primary-600 rounded-2xl p-8 text-white">
        <h2 className="font-heading text-3xl font-bold mb-3">
          Global Curriculum Design Platform
        </h2>
        <p className="text-primary-100 text-lg mb-6">
          Designing Competence for Global Learning
        </p>
        
        {/* Search Bar */}
        <div className="relative max-w-2xl">
          <input
            type="text"
            placeholder="Search curricula, subjects, levels..."
            className="w-full pl-12 pr-4 py-3 rounded-lg text-neutral-900 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-accent-500"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <svg
            className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </section>

      {/* Quick Actions */}
      <nav className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Link
          to="/create"
          className="card hover:shadow-lg transition-shadow flex flex-col items-center justify-center p-6 gap-3"
        >
          <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </div>
          <span className="font-medium text-neutral-800">Create</span>
        </Link>
        
        <Link
          to="/"
          className="card hover:shadow-lg transition-shadow flex flex-col items-center justify-center p-6 gap-3"
        >
          <div className="w-12 h-12 bg-accent-100 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
          <span className="font-medium text-neutral-800">Browse</span>
        </Link>
        
        <div className="card hover:shadow-lg transition-shadow flex flex-col items-center justify-center p-6 gap-3">
          <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
          </div>
          <span className="font-medium text-neutral-800">Saved</span>
        </div>
        
        <div className="card hover:shadow-lg transition-shadow flex flex-col items-center justify-center p-6 gap-3">
          <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <span className="font-medium text-neutral-800">Profile</span>
        </div>
      </nav>

      {/* Categories */}
      <section>
        <h3 className="font-heading text-xl font-bold text-neutral-900 mb-4">Categories</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {categoriesLoading ? (
            <div className="col-span-full text-center text-neutral-500 py-8">Loading categories...</div>
          ) : (
            <>
              <button
                onClick={() => setSelectedCategory(null)}
                className={`card hover:shadow-md transition-all text-center py-3 ${
                  !selectedCategory ? 'bg-primary-50 border-primary-200' : ''
                }`}
              >
                <span className="text-sm font-medium text-neutral-800">All</span>
              </button>
              {categories.map((cat: any) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`card hover:shadow-md transition-all text-center py-3 ${
                    selectedCategory === cat.id ? 'bg-primary-50 border-primary-200' : ''
                  }`}
                >
                  <span className="text-sm font-medium text-neutral-800 truncate">{cat.name}</span>
                </button>
              ))}
            </>
          )}
        </div>
      </section>

      {/* Curricula List */}
      <section>
        <h3 className="font-heading text-xl font-bold text-neutral-900 mb-4">
          {selectedCategory ? 'Filtered Curricula' : 'All Curricula'}
        </h3>
        
        {curriculaLoading ? (
          <div className="text-center text-neutral-500 py-12">Loading curricula...</div>
        ) : curricula.length === 0 ? (
          <div className="card text-center py-12">
            <p className="text-neutral-600">No curricula found.</p>
            <p className="text-sm text-neutral-500 mt-2">
              Be the first to create one!
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {curricula.map((curriculum: any) => (
              <CurriculumCard key={curriculum.id} curriculum={curriculum} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
