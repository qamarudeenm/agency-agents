import { useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { curriculumAPI, commentAPI } from '../services/api';
import { useState } from 'react';
import { useAuthStore } from '../contexts/authStore';

export default function CurriculumDetailScreen() {
  const { slug } = useParams<{ slug: string }>();
  const { user } = useAuthStore();
  const queryClient = useQueryClient();
  const [commentText, setCommentText] = useState('');
  const [showCommentForm, setShowCommentForm] = useState(false);

  const { data: curriculumData, isLoading } = useQuery({
    queryKey: ['curriculum', slug],
    queryFn: () => curriculumAPI.getOne(slug!),
    enabled: !!slug,
  });

  const { data: commentsData, refetch: refetchComments } = useQuery({
    queryKey: ['comments', slug],
    queryFn: () => commentAPI.getByCurriculum(curriculumData?.data?.id || ''),
    enabled: !!curriculumData?.data?.id,
  });

  const addCommentMutation = useMutation({
    mutationFn: (content: string) => commentAPI.add(curriculumData?.data?.id || '', content),
    onSuccess: () => {
      setCommentText('');
      setShowCommentForm(false);
      refetchComments();
      queryClient.invalidateQueries({ queryKey: ['comments'] });
    },
  });

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentText.trim()) {
      addCommentMutation.mutate(commentText.trim());
    }
  };

  if (isLoading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
        <p className="text-neutral-600 mt-4">Loading curriculum...</p>
      </div>
    );
  }

  const curriculum = curriculumData?.data;
  const comments = commentsData?.data?.data || [];

  if (!curriculum) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-neutral-900">Curriculum not found</h2>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Curriculum Header */}
      <div className="card">
        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-primary-100 text-primary-700">
          {curriculum.category_name || 'General'}
        </span>
        
        <h1 className="font-heading text-3xl font-bold text-neutral-900 mt-4 mb-2">
          {curriculum.title}
        </h1>
        
        {curriculum.description && (
          <p className="text-neutral-600 mb-4">{curriculum.description}</p>
        )}
        
        <div className="flex items-center gap-6 text-sm text-neutral-500 pb-4 border-b border-neutral-200">
          <span>Level: {curriculum.level || 'Not specified'}</span>
          <span>Version: {curriculum.version}</span>
          <span className="flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            {curriculum.view_count || 0} views
          </span>
        </div>

        <div className="flex items-center gap-3 mt-4">
          <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
            <span className="text-primary-700 font-semibold">
              {curriculum.creator_name?.charAt(0) || 'U'}
            </span>
          </div>
          <div>
            <p className="text-sm font-medium text-neutral-900">{curriculum.creator_name || 'Unknown'}</p>
            <p className="text-xs text-neutral-500">{curriculum.creator_institution || 'Independent'}</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="card">
        <h2 className="font-heading text-xl font-bold text-neutral-900 mb-4">Content</h2>
        <div className="prose prose-neutral max-w-none">
          {typeof curriculum.content === 'object' ? (
            <pre className="bg-neutral-50 p-4 rounded-lg overflow-x-auto text-sm">
              {JSON.stringify(curriculum.content, null, 2)}
            </pre>
          ) : (
            <p className="text-neutral-700">{curriculum.content}</p>
          )}
        </div>
      </div>

      {/* Comments Section */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-heading text-xl font-bold text-neutral-900">
            Discussion ({comments.length})
          </h2>
          {user && (
            <button
              onClick={() => setShowCommentForm(!showCommentForm)}
              className="btn-primary text-sm"
            >
              Add Comment
            </button>
          )}
        </div>

        {!user && (
          <p className="text-sm text-neutral-600 bg-neutral-50 p-4 rounded-lg">
            <a href="/login" className="text-primary-600 hover:underline">Sign in</a> to join the discussion
          </p>
        )}

        {showCommentForm && (
          <form onSubmit={handleAddComment} className="mb-6">
            <textarea
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Write your comment or question..."
              className="input-field min-h-[100px] mb-3"
              required
            />
            <div className="flex gap-3">
              <button
                type="submit"
                disabled={addCommentMutation.isPending}
                className="btn-primary disabled:opacity-50"
              >
                {addCommentMutation.isPending ? 'Posting...' : 'Post Comment'}
              </button>
              <button
                type="button"
                onClick={() => setShowCommentForm(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
            <p className="text-xs text-neutral-500 mt-2">
              Comments require admin approval before appearing publicly.
            </p>
          </form>
        )}

        {/* Comments List */}
        <div className="space-y-4">
          {comments.length === 0 ? (
            <p className="text-neutral-600 text-center py-8">
              No comments yet. Be the first to comment!
            </p>
          ) : (
            comments.map((comment: any) => (
              <div key={comment.id} className="border-l-2 border-neutral-200 pl-4 py-2">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                    <span className="text-primary-700 font-semibold text-sm">
                      {comment.user_name?.charAt(0) || 'U'}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-neutral-900">{comment.user_name || 'Anonymous'}</p>
                    <p className="text-xs text-neutral-500">
                      {new Date(comment.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  {!comment.is_approved && (
                    <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded ml-2">
                      Pending Approval
                    </span>
                  )}
                </div>
                <p className="text-neutral-800">{comment.content}</p>
                
                {/* Replies */}
                {comment.replies?.map((reply: any) => (
                  <div key={reply.id} className="mt-3 ml-4 pl-4 border-l-2 border-neutral-100">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 bg-accent-100 rounded-full flex items-center justify-center">
                        <span className="text-accent-700 font-semibold text-xs">
                          {reply.user_name?.charAt(0) || 'U'}
                        </span>
                      </div>
                      <span className="text-sm font-medium text-neutral-900">{reply.user_name || 'Anonymous'}</span>
                    </div>
                    <p className="text-neutral-800 text-sm">{reply.content}</p>
                  </div>
                ))}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
