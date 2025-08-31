import { AlertTriangle } from 'lucide-react';
import Modal from './Modal';

const DeleteConfirmationModal = ({ isOpen, onClose, onConfirm, loading }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Confirm Deletion">
      <div className="text-center">
        <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100">
          <AlertTriangle className="h-6 w-6 text-red-600" />
        </div>
        <h3 className="mt-3 text-lg font-medium text-slate-900">
          Delete Product
        </h3>
        <div className="mt-2 px-7 py-3">
          <p className="text-sm text-slate-500">
            Are you sure you want to delete this product? This action cannot be undone.
          </p>
        </div>
        <div className="items-center px-4 py-3 flex justify-center gap-3">
          <button
            onClick={onClose}
            className="bg-slate-100 text-slate-700 font-semibold py-2 px-6 rounded-xl hover:bg-slate-200 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className="bg-red-600 text-white font-semibold py-2 px-6 rounded-xl hover:bg-red-700 transition-colors disabled:bg-red-400"
          >
            {loading ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteConfirmationModal;