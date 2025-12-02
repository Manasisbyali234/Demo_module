import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { X } from 'lucide-react';

const schema = yup.object({
  title: yup
    .string()
    .required('Title is required')
    .max(150, 'Title must be at most 150 characters'),
  description: yup
    .string()
    .required('Description is required')
    .max(1000, 'Description must be at most 1000 characters'),
  videoUrl: yup.string().required('Video URL is required'),
  videoType: yup.string().oneOf(['youtube', 'vimeo', 'uploaded']),
  moduleId: yup.string().required('Module is required'),
  duration: yup.string(),
  tags: yup.string(),
  isFeatured: yup.boolean(),
});

export default function VideoForm({
  modules = [],
  onSubmit,
  isLoading = false,
  initialValues = null,
  onCancel,
}) {
  const [tagsInput, setTagsInput] = useState(
    initialValues?.tags?.join(', ') || ''
  );

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: initialValues || {
      title: '',
      description: '',
      videoUrl: '',
      videoType: 'youtube',
      moduleId: '',
      duration: '',
      isFeatured: false,
    },
  });

  const handleFormSubmit = (data) => {
    const formData = {
      ...data,
      tags: tagsInput.split(',').map((tag) => tag.trim()).filter(Boolean),
    };
    onSubmit(formData);
  };

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      className="bg-white rounded-lg shadow p-6 space-y-6"
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-textPrimary">
          {initialValues ? 'Edit Video' : 'Create New Video'}
        </h2>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="text-textSecondary hover:text-textPrimary"
          >
            <X size={24} />
          </button>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-textPrimary mb-2">
          Title *
        </label>
        <input
          {...register('title')}
          type="text"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Enter video title"
        />
        {errors.title && (
          <p className="text-error text-sm mt-1">{errors.title.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-textPrimary mb-2">
          Description *
        </label>
        <textarea
          {...register('description')}
          rows="4"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Enter video description"
        ></textarea>
        {errors.description && (
          <p className="text-error text-sm mt-1">{errors.description.message}</p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-textPrimary mb-2">
            Module *
          </label>
          <select
            {...register('moduleId')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">Select a module</option>
            {modules.map((module) => (
              <option key={module._id} value={module._id}>
                {module.title}
              </option>
            ))}
          </select>
          {errors.moduleId && (
            <p className="text-error text-sm mt-1">{errors.moduleId.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-textPrimary mb-2">
            Video Type
          </label>
          <select
            {...register('videoType')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="youtube">YouTube</option>
            <option value="vimeo">Vimeo</option>
            <option value="uploaded">Uploaded</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-textPrimary mb-2">
          Video URL *
        </label>
        <input
          {...register('videoUrl')}
          type="text"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="https://youtube.com/watch?v=..."
        />
        {errors.videoUrl && (
          <p className="text-error text-sm mt-1">{errors.videoUrl.message}</p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-textPrimary mb-2">
            Duration
          </label>
          <input
            {...register('duration')}
            type="text"
            placeholder="10:30"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div className="flex items-center space-x-4">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              {...register('isFeatured')}
              type="checkbox"
              className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
            />
            <span className="text-sm font-medium text-textPrimary">
              Featured Video
            </span>
          </label>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-textPrimary mb-2">
          Tags (comma-separated)
        </label>
        <input
          type="text"
          value={tagsInput}
          onChange={(e) => setTagsInput(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="React, JavaScript, Web Development"
        />
      </div>

      <div className="flex justify-end space-x-4">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-2 border border-gray-300 rounded-lg text-textSecondary hover:bg-gray-50 transition"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={isLoading}
          className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-blue-600 transition disabled:opacity-50"
        >
          {isLoading
            ? 'Saving...'
            : initialValues
              ? 'Update Video'
              : 'Create Video'}
        </button>
      </div>
    </form>
  );
}
