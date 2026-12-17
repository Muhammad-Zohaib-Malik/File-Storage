import { AlertTriangle, Trash2, X } from "lucide-react";

function ConfirmDeleteModal({
  item,
  onConfirm,
  onCancel,
  isPermanent,
  isRecover,
  type = "user",
}) {
  if (!item) return null;

  const getItemLabel = () => {
    switch (type) {
      case "file": return `file "${item.name}"`;
      case "directory": return `folder "${item.name}"`;
      default: return `user "${item.email}"`;
    }
  };

  let title = "Confirm deletion";
  let message = `Are you sure you want to delete ${getItemLabel()}?`;
  let info = "";
  let buttonText = "Delete";
  let btnCls = "bg-red-600 text-white hover:bg-red-700";
  let Icon = Trash2;
  let iconColorCls = "text-red-600 bg-red-50";

  if (isPermanent) {
    title = "Delete forever";
    message = `Permanently delete ${getItemLabel()}?`;
    info = "This action cannot be undone.";
    buttonText = "Delete forever";
    Icon = AlertTriangle;
  }

  if (isRecover) {
    title = "Recover item";
    message = `Recover ${getItemLabel()}?`;
    buttonText = "Recover";
    btnCls = "bg-[#0b57d0] text-white hover:bg-[#0842a0]";
    iconColorCls = "text-[#0b57d0] bg-blue-50";
    Icon = undefined; // no particular icon needed or use a different one
  }

  return (
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onCancel}
    >
      <div
        className="bg-white rounded-2xl shadow-xl w-full max-w-sm overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            {Icon && (
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${iconColorCls}`}>
                <Icon className="w-4 h-4" strokeWidth={2} />
              </div>
            )}
            <h2 className="text-lg font-medium text-gray-800">
              {title}
            </h2>
          </div>
          <button 
            onClick={onCancel}
            className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-1.5 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          <p className="text-sm text-gray-700 mb-4">{message}</p>
          {info && (
            <p className="text-sm text-red-600 mb-4">
              {info}
            </p>
          )}

          <div className="flex justify-end gap-3 mt-6">
            <button
              onClick={onCancel}
              className="px-5 py-2 text-sm font-medium text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-full transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={() => onConfirm(item)}
              className={`px-5 py-2 text-sm font-medium rounded-full hover:shadow-sm transition-all duration-150 ${btnCls}`}
            >
              {buttonText}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDeleteModal;
