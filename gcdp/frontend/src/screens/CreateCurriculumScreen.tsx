import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery } from '@tanstack/react-query';
import { curriculumAPI, categoryAPI } from '../services/api';
import { useAuthStore } from '../contexts/authStore';

export default function CreateCurriculumScreen() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [formData, setFormData] = useState({
    title: '',
    category_id: '',
    level: '',
    description: '',
    content: '',
  });

  const { data: categoriesData } = useQuery({
    queryKey: ['categories'],
    queryFn: () => categoryAPI.getAll(),
  });

  const createMutation = useMutation({
    mutationFn: (data: any) => curriculumAPI.create(data),
    onSuccess: (response) => {
      const curriculum = response.data.data;
      navigate(`/curriculum/${curriculum.slug}`);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate({
      ...formData,
      content: formData.content || {}, // Can be JSON or text
    });
  };

  if (user?.role !== 'superadmin' && user?.role !== 'researcher') {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-neutral-900">Access Denied</h2>
        <p className="text-neutral-600 mt-2">You don't have permission to create curricula.</p>
      </div>
    );
  }

  const categories = categoriesData?.data?.data || [];

  return (
    <div className="max-w-3xl mx-auto">
      <div className="card">
        <h1 className="font-heading text-2xl font-bold text-neutral-900 mb-6">
          Create New Curriculum
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-neutral-700 mb-2">
              Title *
            </label>
            <input
              id="title"
              type="text"
              required
              className="input-field"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g., National Curriculum for Arabic Studies"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-neutral-700 mb-2">
                Category *
              </label>
              <select
                id="category"
                required
                className="input-field"
                value={formData.category_id}
                onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
              >
                <option value="">Select a category</option>
                {categories.map((cat: any) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="level" className="block text-sm font-medium text-neutral-700 mb-2">
                Level
              </label>
              <input
                id="level"
                type="text"
                className="input-field"
                value={formData.level}
                onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                placeholder="e.g., Undergraduate, Professional"
              />
            </div>
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-neutral-700 mb-2">
              Description
            </label>
            <textarea
              id="description"
              className="input-field min-h-[100px]"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Brief description of this curriculum..."
            />
          </div>

          <div>
            <label htmlFor="content" className="block text-sm font-medium text-neutral-700 mb-2">
              Content
            </label>
            <textarea
              id="content"
              className="input-field min-h-[200px] font-mono text-sm"
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              placeholder="Enter curriculum content (can be plain text or JSON)..."
            />
            <p className="text-xs text-neutral-500 mt-1">
              For structured content, use JSON format. Otherwise, plain text is fine.
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={createMutation.isPending}
              className="btn-primary disabled:opacity-50"
            >
              {createMutation.isPending ? 'Creating...' : 'Create Curriculum'}
            </button>
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="btn-secondary"
            >
              Cancel
            </button>
          </div>

          <p className="text-xs text-neutral-500">
            * Curriculum will be saved as draft. You can publish it later from the admin dashboard.
          </p>
        </form>
      </div>
    </div>
  );
}
