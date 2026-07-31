import React, { useState } from 'react';
import {
  Star,
  MessageSquare,
  CheckCircle,
  XCircle,
  Trash2,
  CornerDownRight,
  Send,
  Filter,
  Check,
  Building2,
  Home
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { Review } from '../../types';

export const ReviewsTab: React.FC = () => {
  const { reviews, updateReviewStatus, addAdminReplyToReview, deleteReview } = useAdmin();

  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [filterRating, setFilterRating] = useState<number | 0>(0);
  const [replyingReviewId, setReplyingReviewId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  const filteredReviews = reviews.filter(r => {
    const matchesStatus = filterStatus === 'all' ? true : r.status === filterStatus;
    const matchesRating = filterRating === 0 ? true : r.rating === filterRating;
    return matchesStatus && matchesRating;
  });

  const handleSendReply = (reviewId: string) => {
    if (!replyText.trim()) return;
    addAdminReplyToReview(reviewId, replyText.trim());
    setReplyingReviewId(null);
    setReplyText('');
  };

  return (
    <div className="space-y-6">
      {/* Filters Header */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-2">
          <select
            value={filterStatus}
            onChange={e => setFilterStatus(e.target.value as any)}
            className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-700 dark:text-slate-300"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending Approval ({reviews.filter(r => r.status === 'pending').length})</option>
            <option value="approved">Approved Reviews</option>
            <option value="rejected">Rejected Reviews</option>
          </select>

          <select
            value={filterRating}
            onChange={e => setFilterRating(Number(e.target.value))}
            className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-700 dark:text-slate-300"
          >
            <option value={0}>All Ratings</option>
            <option value={5}>5 Stars Only</option>
            <option value={4}>4 Stars Only</option>
            <option value={3}>3 Stars & Below</option>
          </select>
        </div>

        <div className="text-xs text-slate-500 font-semibold">
          Total Reviews: <strong className="text-slate-900 dark:text-white">{reviews.length}</strong>
        </div>
      </div>

      {/* Reviews Cards List */}
      <div className="space-y-4">
        {filteredReviews.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 p-12 text-center rounded-3xl border border-slate-200 dark:border-slate-800 text-slate-400 text-xs">
            No reviews match the selected filter criteria.
          </div>
        ) : (
          filteredReviews.map(review => (
            <div
              key={review.id}
              className={`bg-white dark:bg-slate-900 border rounded-3xl p-6 shadow-sm space-y-4 ${
                review.status === 'pending'
                  ? 'border-amber-300 bg-amber-50/10'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              {/* Header: Guest Info & Rating */}
              <div className="flex flex-col sm:flex-row justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center font-bold text-slate-700 dark:text-slate-300 text-sm">
                    {review.customerName.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white">{review.customerName}</h4>
                    <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                      {review.propertyType === 'resort' ? <Building2 className="w-3 h-3 text-emerald-500" /> : <Home className="w-3 h-3 text-teal-500" />}
                      <span>{review.propertyName} &bull; {review.createdAt}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < review.rating ? 'fill-amber-400' : 'text-slate-300 dark:text-slate-700'}`}
                      />
                    ))}
                  </div>

                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      review.status === 'approved'
                        ? 'bg-emerald-100 text-emerald-800'
                        : review.status === 'pending'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    {review.status}
                  </span>
                </div>
              </div>

              {/* Review Text */}
              <div className="text-xs space-y-1">
                <p className="font-bold text-slate-900 dark:text-white text-sm">{review.title}</p>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{review.comment}</p>
              </div>

              {/* Existing Admin Reply */}
              {review.adminReply && (
                <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs space-y-1 flex items-start gap-2">
                  <CornerDownRight className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-emerald-600 dark:text-emerald-400">
                      Official Reply by {review.adminReply.repliedBy}
                    </p>
                    <p className="text-slate-700 dark:text-slate-300 mt-1">{review.adminReply.replyText}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{review.adminReply.repliedAt}</p>
                  </div>
                </div>
              )}

              {/* Inline Reply Box */}
              {replyingReviewId === review.id && (
                <div className="flex gap-2 pt-2">
                  <input
                    type="text"
                    placeholder="Type official management reply..."
                    value={replyText}
                    onChange={e => setReplyText(e.target.value)}
                    className="flex-1 px-3 py-2 text-xs border border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800"
                  />
                  <button
                    onClick={() => handleSendReply(review.id)}
                    className="px-4 py-2 bg-emerald-600 text-white font-bold rounded-xl text-xs flex items-center gap-1"
                  >
                    <Send className="w-3.5 h-3.5" /> Post Reply
                  </button>
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateReviewStatus(review.id, 'approved')}
                    className="px-3 py-1.5 bg-emerald-100 text-emerald-800 hover:bg-emerald-200 rounded-xl font-semibold flex items-center gap-1"
                  >
                    <CheckCircle className="w-3.5 h-3.5" /> Approve
                  </button>
                  <button
                    onClick={() => updateReviewStatus(review.id, 'rejected')}
                    className="px-3 py-1.5 bg-rose-100 text-rose-800 hover:bg-rose-200 rounded-xl font-semibold flex items-center gap-1"
                  >
                    <XCircle className="w-3.5 h-3.5" /> Reject
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setReplyingReviewId(replyingReviewId === review.id ? null : review.id)}
                    className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 rounded-xl font-semibold flex items-center gap-1"
                  >
                    <MessageSquare className="w-3.5 h-3.5" /> Reply
                  </button>
                  <button
                    onClick={() => deleteReview(review.id)}
                    className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
