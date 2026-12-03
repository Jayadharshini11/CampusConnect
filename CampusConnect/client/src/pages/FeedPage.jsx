import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, MessageCircle, Trash2, Send } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { postApi } from '../api/services';
import { getErrorMessage } from '../api/axios';
import { Alert, Avatar, EmptyState, Spinner } from '../components/UI';
import { FeedIntroAnimation } from '../components/FeedIntroAnimation';

export const FeedPage = () => {
  const { user } = useAuth();
  const [showIntro, setShowIntro] = useState(true);
  const [posts, setPosts] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [newPost, setNewPost] = useState({
    title: '',
    content: '',
    category: 'general',
    tags: '',
  });
  const [creating, setCreating] = useState(false);

  const [openComments, setOpenComments] = useState({});
  const [commentsByPost, setCommentsByPost] = useState({});
  const [commentText, setCommentText] = useState({});

  const fetchPosts = async (page = 1, append = false) => {
    try {
      if (!append) setLoading(true);
      const res = await postApi.list({
        page,
        limit: 10,
        ...(category ? { category } : {}),
      });
      const { items, pagination: pag } = res.data.data;
      setPosts((prev) => (append ? [...prev, ...items] : items));
      setPagination(pag);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load feed'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts(1, false);
  }, [category]);

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!newPost.title.trim() || !newPost.content.trim()) return;
    setError('');
    setCreating(true);
    try {
      const res = await postApi.create({
        title: newPost.title.trim(),
        content: newPost.content.trim(),
        category: newPost.category,
        tags: newPost.tags
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
      });
      const created = res.data.data.post;
      created.authorId = {
        _id: user._id,
        name: user.name,
        department: user.department,
        avatarUrl: user.avatarUrl,
      };
      setPosts((prev) => [created, ...prev]);
      setNewPost({ title: '', content: '', category: 'general', tags: '' });
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to create post'));
    } finally {
      setCreating(false);
    }
  };

  const handleToggleLike = async (postId) => {
    try {
      const res = await postApi.toggleLike(postId);
      const { liked, likesCount } = res.data.data;
      setPosts((prev) =>
        prev.map((p) => {
          if (p._id !== postId) return p;
          const likes = liked
            ? [...(p.likes || []), user._id]
            : (p.likes || []).filter((id) => id !== user._id);
          return { ...p, likes, likesCount };
        })
      );
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to update like'));
    }
  };

  const handleDeletePost = async (postId) => {
    try {
      await postApi.remove(postId);
      setPosts((prev) => prev.filter((p) => p._id !== postId));
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to delete post'));
    }
  };

  const toggleComments = async (postId) => {
    const isOpen = !openComments[postId];
    setOpenComments((prev) => ({ ...prev, [postId]: isOpen }));
    if (isOpen && !commentsByPost[postId]) {
      try {
        const res = await postApi.listComments(postId, { limit: 20 });
        setCommentsByPost((prev) => ({ ...prev, [postId]: res.data.data.items }));
      } catch (err) {
        setError(getErrorMessage(err, 'Failed to load comments'));
      }
    }
  };

  const handleAddComment = async (e, postId) => {
    e.preventDefault();
    const content = (commentText[postId] || '').trim();
    if (!content) return;
    try {
      const res = await postApi.addComment(postId, content);
      const added = res.data.data.comment;
      added.authorId = { _id: user._id, name: user.name, avatarUrl: user.avatarUrl };
      setCommentsByPost((prev) => ({
        ...prev,
        [postId]: [...(prev[postId] || []), added],
      }));
      setPosts((prev) =>
        prev.map((p) => (p._id === postId ? { ...p, commentsCount: p.commentsCount + 1 } : p))
      );
      setCommentText((prev) => ({ ...prev, [postId]: '' }));
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to add comment'));
    }
  };

  if (showIntro) {
    return <FeedIntroAnimation onComplete={() => setShowIntro(false)} />;
  }

  return (
    <div className="space-y-5">
      <Alert type="error" message={error} onClose={() => setError('')} />

      {/* Create Post Card */}
      <form
        onSubmit={handleCreatePost}
        className="bg-white border border-[#EADFD2] rounded-xl p-5 space-y-3"
      >
        <div className="flex items-center gap-3">
          <Avatar name={user?.name} src={user?.avatarUrl} size="md" />
          <input
            value={newPost.title}
            onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
            placeholder="Share an idea, announcement, or opportunity..."
            className="flex-1 px-3.5 py-2 text-sm bg-[#FFF8E7] border border-[#EADFD2] rounded-lg focus:outline-none focus:border-[#C9363E]"
            required
          />
        </div>
        <textarea
          rows={3}
          value={newPost.content}
          onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
          placeholder="Write your post details..."
          className="w-full px-3.5 py-2 text-sm bg-[#FFF8E7] border border-[#EADFD2] rounded-lg focus:outline-none focus:border-[#C9363E]"
          required
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={newPost.category}
              onChange={(e) => setNewPost({ ...newPost, category: e.target.value })}
              className="px-3 py-1.5 text-xs font-medium bg-[#FFF8E7] border border-[#EADFD2] rounded-lg focus:outline-none focus:border-[#C9363E]"
            >
              <option value="general">General</option>
              <option value="idea">Idea</option>
              <option value="announcement">Announcement</option>
              <option value="opportunity">Opportunity</option>
            </select>
            <input
              value={newPost.tags}
              onChange={(e) => setNewPost({ ...newPost, tags: e.target.value })}
              placeholder="Tags (comma-separated)"
              className="px-3 py-1.5 text-xs bg-[#FFF8E7] border border-[#EADFD2] rounded-lg focus:outline-none focus:border-[#C9363E]"
            />
          </div>
          <button
            type="submit"
            disabled={creating}
            className="px-4 py-2 rounded-lg bg-[#C9363E] text-white text-xs font-semibold hover:bg-[#B83235] disabled:opacity-60 flex items-center gap-1.5"
          >
            {creating && <Spinner size="sm" className="text-white" />}
            Post
          </button>
        </div>
      </form>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {[
          { value: '', label: 'All' },
          { value: 'general', label: 'General' },
          { value: 'idea', label: 'Ideas' },
          { value: 'announcement', label: 'Announcements' },
          { value: 'opportunity', label: 'Opportunities' },
        ].map((tab) => (
          <button
            key={tab.value || 'all'}
            type="button"
            onClick={() => setCategory(tab.value)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              category === tab.value
                ? 'bg-[#C9363E] text-white border-[#C9363E]'
                : 'bg-white text-[#574B46] border-[#EADFD2] hover:text-[#211C1A]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Posts List */}
      {loading ? (
        <div className="flex justify-center py-10">
          <Spinner size="lg" />
        </div>
      ) : posts.length === 0 ? (
        <EmptyState
          title="No posts yet"
          description="Be the first to share an update, idea, or opportunity with your campus."
        />
      ) : (
        <div className="space-y-4">
          {posts.map((post) => {
            const author = post.authorId || {};
            const isOwner = author._id === user?._id;
            const isAdmin = user?.role === 'college_admin' || user?.role === 'super_admin';
            const isLiked = (post.likes || []).includes(user?._id);

            if (showIntro) {
    return <FeedIntroAnimation onComplete={() => setShowIntro(false)} />;
  }

  return (
              <article
                key={post._id}
                className="bg-white border border-[#EADFD2] rounded-xl p-5 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <Link to={`/profile/${author._id}`} className="flex items-center gap-3 group">
                    <Avatar name={author.name} src={author.avatarUrl} size="md" />
                    <div>
                      <p className="text-sm font-semibold text-[#211C1A] group-hover:text-[#C9363E]">
                        {author.name || 'Student'}
                      </p>
                      <p className="text-xs text-[#574B46]">
                        {author.department || 'Campus'} ·{' '}
                        {new Date(post.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </Link>

                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 text-[11px] font-medium rounded-full bg-[#FFF8E7] border border-[#EADFD2] text-[#574B46] capitalize">
                      {post.category}
                    </span>
                    {(isOwner || isAdmin) && (
                      <button
                        type="button"
                        onClick={() => handleDeletePost(post._id)}
                        className="p-1.5 rounded-lg text-[#574B46] hover:text-red-600 hover:bg-red-50"
                        title="Delete post"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                <div>
                  <h2 className="text-base font-semibold text-[#211C1A]">{post.title}</h2>
                  <p className="text-sm text-[#211C1A]/90 mt-1 whitespace-pre-line leading-relaxed">
                    {post.content}
                  </p>
                </div>

                {post.tags?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-[11px] rounded bg-[#C9363E]/10 text-[#C9363E] font-medium"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="pt-2 border-t border-[#EADFD2] flex items-center gap-5">
                  <button
                    type="button"
                    onClick={() => handleToggleLike(post._id)}
                    className={`flex items-center gap-1.5 text-xs font-medium ${
                      isLiked ? 'text-red-600' : 'text-[#574B46] hover:text-[#211C1A]'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                    {post.likesCount || 0}
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleComments(post._id)}
                    className="flex items-center gap-1.5 text-xs font-medium text-[#574B46] hover:text-[#211C1A]"
                  >
                    <MessageCircle className="w-4 h-4" />
                    {post.commentsCount || 0} Comments
                  </button>
                </div>

                {openComments[post._id] && (
                  <div className="pt-3 border-t border-[#EADFD2] space-y-3">
                    <div className="space-y-2.5 max-h-60 overflow-y-auto">
                      {(commentsByPost[post._id] || []).map((c) => (
                        <div key={c._id} className="flex items-start gap-2.5 text-xs">
                          <Avatar name={c.authorId?.name} src={c.authorId?.avatarUrl} size="sm" />
                          <div className="flex-1 bg-[#FFF8E7] border border-[#EADFD2] rounded-lg px-3 py-2">
                            <span className="font-semibold text-[#211C1A]">
                              {c.authorId?.name || 'Student'}
                            </span>
                            <p className="text-[#211C1A]/90 mt-0.5">{c.content}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <form onSubmit={(e) => handleAddComment(e, post._id)} className="flex gap-2">
                      <input
                        value={commentText[post._id] || ''}
                        onChange={(e) =>
                          setCommentText((prev) => ({ ...prev, [post._id]: e.target.value }))
                        }
                        placeholder="Write a comment..."
                        className="flex-1 px-3 py-1.5 text-xs bg-[#FFF8E7] border border-[#EADFD2] rounded-lg focus:outline-none focus:border-[#C9363E]"
                      />
                      <button
                        type="submit"
                        className="px-3 py-1.5 rounded-lg bg-[#C9363E] text-white text-xs font-medium hover:bg-[#B83235]"
                      >
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </form>
                  </div>
                )}
              </article>
            );
          })}

          {pagination?.hasNextPage && (
            <div className="text-center">
              <button
                type="button"
                onClick={() => fetchPosts(pagination.page + 1, true)}
                className="px-5 py-2 rounded-lg bg-white border border-[#EADFD2] text-xs font-semibold text-[#211C1A] hover:bg-[#F1F5F9]"
              >
                Load more posts
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
