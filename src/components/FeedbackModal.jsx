// FeedbackModal.js - Enhanced version with update handling
import React from 'react';
import { X, CheckCircle, XCircle, Star } from 'lucide-react';

const FeedbackModal = ({ 
  show, 
  onClose, 
  formData, 
  onFormChange, 
  onSubmit, 
  isSubmitting, 
  submissionStatus 
}) => {
  if (!show) return null;

  // Function to render star rating
  const renderStars = () => {
    return (
      <div className="flex justify-center space-x-1 mb-4">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onFormChange({ target: { name: 'rating', value: star } })}
            className={`p-1 transition-colors ${
              star <= formData.rating 
                ? 'text-yellow-400 hover:text-yellow-500' 
                : 'text-gray-300 hover:text-yellow-300'
            }`}
          >
            <Star 
              size={28} 
              fill={star <= formData.rating ? 'currentColor' : 'none'} 
            />
          </button>
        ))}
      </div>
    );
  };

  // Function to get status message
  const getStatusMessage = () => {
    switch (submissionStatus) {
      case 'success':
        return 'Feedback submitted successfully!';
      case 'updated':
        return 'Your feedback has been updated successfully!';
      case 'error':
        return 'Failed to submit feedback. Please try again.';
      default:
        return '';
    }
  };

  // Function to get status color
  const getStatusColor = () => {
    switch (submissionStatus) {
      case 'success':
      case 'updated':
        return 'bg-green-500';
      case 'error':
        return 'bg-red-500';
      default:
        return '';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900 bg-opacity-75 transition-opacity duration-300">
      <div className="relative w-full max-w-md mx-auto bg-white p-6 rounded-2xl shadow-2xl transform transition-transform duration-300 scale-100">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
          aria-label="Close"
        >
          <X size={24} />
        </button>

        <h2 className="text-3xl font-extrabold text-center mb-6 text-gray-800">
          Give Feedback
        </h2>
        <p className="text-center text-gray-500 mb-8">
          Help us improve by sharing your experience!
        </p>

        <form onSubmit={onSubmit} className="space-y-6">
          {/* Star Rating */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3 text-center">
              Rate your experience
            </label>
            {renderStars()}
            <p className="text-center text-sm text-gray-500">
              {formData.rating > 0 && `You rated: ${formData.rating} star${formData.rating !== 1 ? 's' : ''}`}
            </p>
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
              Tell us more about your experience
            </label>
            <textarea
              id="description"
              name="description"
              rows="4"
              placeholder="Share your thoughts, suggestions, or any issues you encountered..."
              value={formData.description}
              onChange={onFormChange}
              required
              minLength={10}
              maxLength={1000}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 resize-none"
            />
            <div className="text-right text-xs text-gray-500 mt-1">
              {formData.description.length}/1000 characters
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting || formData.rating === 0}
            className={`w-full flex justify-center items-center px-6 py-3 border border-transparent rounded-full shadow-sm text-lg font-semibold text-white transition-colors duration-200 ${
              isSubmitting || formData.rating === 0
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500'
            }`}
          >
            {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
          </button>
        </form>

        {/* Status Message */}
        {submissionStatus && (
          <div className={`mt-6 p-4 rounded-lg flex items-center space-x-3 text-white ${getStatusColor()}`}>
            {(submissionStatus === 'success' || submissionStatus === 'updated') ? (
              <CheckCircle size={20} />
            ) : (
              <XCircle size={20} />
            )}
            <span>{getStatusMessage()}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default FeedbackModal;