import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { X } from 'lucide-react';

const schema = yup.object({
  title: yup
    .string()
    .required('Title is required')
    .max(100, 'Title must be at most 100 characters'),
  description: yup
    .string()
    .required('Description is required')
    .max(500, 'Description must be at most 500 characters'),
  order: yup.number().required('Order is required').min(0),
});

export default function ModuleForm({
  onSubmit,
  isLoading = false,
  initialValues = null,
  onCancel,
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: initialValues || {
      title: '',
      description: '',
      order: 0,
    },
  });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white rounded-lg shadow p-6 space-y-6"
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-textPrimary">
          {initialValues ? 'Edit Module' : 'Create New Module'}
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
          placeholder="Enter module title"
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
          placeholder="Enter module description"
        ></textarea>
        {errors.description && (
          <p className="text-error text-sm mt-1">
            {errors.description.message}
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-textPrimary mb-2">
          Order *
        </label>
        <input
          {...register('order', { valueAsNumber: true })}
          type="number"
          min="0"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Enter module order"
        />
        {errors.order && (
          <p className="text-error text-sm mt-1">{errors.order.message}</p>
        )}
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
              ? 'Update Module'
              : 'Create Module'}
        </button>
      </div>
    </form>
  );
}
